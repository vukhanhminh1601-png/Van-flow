/**
 * VănFlow — Student Work View & Interactive SVG Map (js/modules/student-work-view.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'student-work-view',
      pageTitle: 'Đọc văn bản & Bản đồ SVG',
      subtitle: 'Khám phá nhân vật, xung đột, diễn biến tâm lý và tóm tắt thông minh AI-3',
      allowedRoles: ['student']
    });
    if (!ok) return;

    const root = doc.getElementById('student-work-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);

    try {
      const [allWorks, allNodes] = await Promise.all([
        VanFlow.API.list('works'),
        VanFlow.API.list('workNodes')
      ]);

      const works = allWorks.filter(function (w) { return w.status === 'published'; });
      if (!works.length) {
        root.innerHTML = VanFlow.UI.renderEmptyState({
          title: 'Chưa có tác phẩm đang mở',
          description: 'Hiện không có tác phẩm nào ở trạng thái Đã xuất bản.'
        });
        return;
      }

      const params = new URLSearchParams(global.location.search);
      const requestedId = params.get('workId');
      let currentWork = works.find(function (w) { return w.id === requestedId; }) || works[0];

      root.innerHTML =
        '<div class="card">' +
        '  <div class="card-body row-between">' +
        '    <div class="row-wrap">' +
        '      <label class="form-label" for="swv-work-select" style="margin:0">Chọn tác phẩm:</label>' +
        '      <select id="swv-work-select" class="form-select" style="width:auto">' +
                 works.map(function (w) {
                   return '<option value="' + w.id + '"' + (w.id === currentWork.id ? ' selected' : '') + '>' +
                     VanFlow.UI.escapeHtml(w.title + ' — ' + w.author) + '</option>';
                 }).join('') +
        '      </select>' +
        '    </div>' +
        '    <div class="row-wrap">' +
        '      <a id="swv-go-outline" href="student-outline.html?workId=' + encodeURIComponent(currentWork.id) + '" class="btn btn-sm btn-primary">Lập dàn ý tác phẩm này</a>' +
        '      <a id="swv-go-quiz" href="student-quiz.html?workId=' + encodeURIComponent(currentWork.id) + '" class="btn btn-sm btn-outline">Làm Quiz ôn tập</a>' +
        '    </div>' +
        '  </div>' +
        '</div>' +
        '<div id="swv-map-host"></div>';

      function renderCurrent(work) {
        const nodes = allNodes.filter(function (n) { return n.workId === work.id; });
        doc.getElementById('swv-go-outline').href = 'student-outline.html?workId=' + encodeURIComponent(work.id);
        doc.getElementById('swv-go-quiz').href = 'student-quiz.html?workId=' + encodeURIComponent(work.id);
        VanFlow.WorkMap.render(doc.getElementById('swv-map-host'), work, nodes);
      }

      doc.getElementById('swv-work-select').addEventListener('change', function (e) {
        const next = works.find(function (w) { return w.id === e.target.value; });
        if (next) {
          currentWork = next;
          renderCurrent(next);
        }
      });

      renderCurrent(currentWork);
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', init);
    }
  }

  init();
})(window);
