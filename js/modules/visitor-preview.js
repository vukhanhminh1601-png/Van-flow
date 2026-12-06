/**
 * VănFlow — Visitor Preview Page Logic (js/modules/visitor-preview.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;

  async function init() {
    await VanFlow.UI.renderAppShell({
      activeNav: 'visitor-preview',
      pageTitle: 'Khám phá tác phẩm mẫu (Khách)',
      subtitle: 'Trải nghiệm bản đồ SVG nhân vật, trục diễn biến tâm lý và tóm tắt AI-3'
    });

    const root = doc.getElementById('visitor-preview-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);

    try {
      const [allWorks, allNodes] = await Promise.all([
        VanFlow.API.list('works'),
        VanFlow.API.list('workNodes')
      ]);

      const previewWorks = allWorks.filter(function (w) {
        return w.status === 'published';
      }).slice(0, 3);

      if (!previewWorks.length) {
        root.innerHTML = VanFlow.UI.renderEmptyState({
          title: 'Chưa có tác phẩm xem thử',
          description: 'Danh sách tác phẩm xem thử hiện đang trống.'
        });
        return;
      }

      const params = new URLSearchParams(global.location.search);
      const requestedId = params.get('workId');
      let selectedWork = previewWorks.find(function (w) { return w.id === requestedId; }) || previewWorks[0];

      root.innerHTML =
        '<div class="card">' +
        '  <div class="card-body row-between">' +
        '    <div class="row-wrap">' +
        '      <label class="form-label" for="vp-work-select" style="margin:0">Chọn tác phẩm xem thử:</label>' +
        '      <select id="vp-work-select" class="form-select" style="width:auto">' +
                 previewWorks.map(function (w) {
                   return '<option value="' + w.id + '"' + (w.id === selectedWork.id ? ' selected' : '') + '>' +
                     VanFlow.UI.escapeHtml(w.title + ' — ' + w.author) + '</option>';
                 }).join('') +
        '      </select>' +
        '    </div>' +
        '    <div class="row-wrap">' +
        '      <span class="text-xs text-muted">Muốn lập dàn ý, viết bài &amp; làm Quiz?</span>' +
        '      <a href="register.html" class="btn btn-sm btn-primary">Đăng ký Học sinh</a>' +
        '    </div>' +
        '  </div>' +
        '</div>' +
        '<div id="vp-map-host"></div>';

      function renderSelected(work) {
        const nodes = allNodes.filter(function (n) { return n.workId === work.id; });
        VanFlow.WorkMap.render(doc.getElementById('vp-map-host'), work, nodes);
      }

      doc.getElementById('vp-work-select').addEventListener('change', function (e) {
        const next = previewWorks.find(function (w) { return w.id === e.target.value; });
        if (next) {
          selectedWork = next;
          renderSelected(next);
        }
      });

      renderSelected(selectedWork);
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', init);
    }
  }

  init();
})(window);
