/**
 * VănFlow — Teacher Writing Assignment CRUD & Progress Tracker (js/modules/teacher-assignment.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  let tasks = [];
  let works = [];
  let outlines = [];
  let submissions = [];
  let users = [];

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'teacher-assignment',
      pageTitle: 'Giao đề viết & Theo dõi tiến độ',
      subtitle: 'Tạo đề bài gắn tác phẩm, chọn khung dàn ý mẫu, đặt hạn nộp và theo dõi tỷ lệ hoàn thành',
      allowedRoles: ['teacher']
    });
    if (!ok) return;

    await loadAll();
  }

  async function loadAll() {
    const root = doc.getElementById('teacher-assignment-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);
    try {
      const res = await Promise.all([
        VanFlow.API.list('writingTasks'),
        VanFlow.API.list('works'),
        VanFlow.API.list('outlines'),
        VanFlow.API.list('essaySubmissions'),
        VanFlow.API.list('users', { ignoreSim: true })
      ]);
      tasks = res[0];
      works = res[1];
      outlines = res[2].filter(function (o) { return o.isTemplate; });
      submissions = res[3];
      users = res[4];
      renderTasks();
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', loadAll);
    }
  }

  function renderTasks() {
    const root = doc.getElementById('teacher-assignment-root');
    const esc = VanFlow.UI.escapeHtml;
    const workMap = {};
    works.forEach(function (w) { workMap[w.id] = w.title; });
    const userMap = {};
    users.forEach(function (u) { userMap[u.id] = u; });

    root.innerHTML =
      '<section class="card">' +
      '  <div class="card-header">' +
      '    <h2 class="card-title">Danh sách đề viết đã giao (' + tasks.length + ')</h2>' +
      '    <button type="button" class="btn btn-primary btn-sm" id="ta-add-btn">+ Giao đề viết mới</button>' +
      '  </div>' +
      '  <div class="table-wrap">' +
           (tasks.length
             ? '<table class="data-table table-responsive-cards">' +
               '<thead><tr><th>Tiêu đề đề bài</th><th>Tác phẩm</th><th>Lớp</th><th>Hạn nộp</th><th>Bài nộp</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>' +
               '<tbody>' +
               tasks.map(function (t) {
                 const subs = submissions.filter(function (s) { return s.taskId === t.id; });
                 const graded = subs.filter(function (s) { return s.status === 'graded'; }).length;
                 return (
                   '<tr>' +
                   '  <td data-label="Đề bài"><strong>' + esc(t.title) + '</strong><div class="text-xs text-muted">Tối thiểu ' + t.minWords + ' từ</div></td>' +
                   '  <td data-label="Tác phẩm">' + esc(workMap[t.workId] || '—') + '</td>' +
                   '  <td data-label="Lớp">' + esc(t.className) + '</td>' +
                   '  <td data-label="Hạn nộp">' + VanFlow.UI.formatDate(t.dueDate) + '</td>' +
                   '  <td data-label="Bài nộp">' + subs.length + ' bài (' + graded + ' đã chấm)</td>' +
                   '  <td data-label="Trạng thái">' + VanFlow.UI.statusBadge(t.status) + '</td>' +
                   '  <td data-label="Thao tác">' +
                   '    <div class="row-wrap">' +
                   '      <button type="button" class="btn btn-sm btn-outline" data-track-task="' + t.id + '">Tiến độ</button>' +
                   '      <button type="button" class="btn btn-sm btn-secondary" data-edit-task="' + t.id + '">Sửa</button>' +
                   (t.status === 'cancelled'
                     ? '<button type="button" class="btn btn-sm btn-primary" data-restore-task="' + t.id + '">Mở lại</button>'
                     : '<button type="button" class="btn btn-sm btn-ghost" data-cancel-task="' + t.id + '">Hủy đề</button>') +
                   '    </div>' +
                   '  </td>' +
                   '</tr>'
                 );
               }).join('') +
               '</tbody></table>'
             : '<div class="card-body">' + VanFlow.UI.renderEmptyState({
                 title: 'Chưa có đề bài nào',
                 description: 'Nhấn "+ Giao đề viết mới" để tạo bài tập cho lớp.'
               }) + '</div>') +
      '  </div>' +
      '</section>' +
      '<div id="ta-progress-host"></div>';

    doc.getElementById('ta-add-btn').addEventListener('click', function () {
      openTaskModal(null);
    });
    doc.querySelectorAll('[data-edit-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const found = tasks.find(function (t) { return t.id === btn.getAttribute('data-edit-task'); });
        if (found) openTaskModal(found);
      });
    });
    doc.querySelectorAll('[data-cancel-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-cancel-task');
        VanFlow.UI.confirmModal('Chuyển đề viết này sang trạng thái Đã hủy (cancelled)? Có thể mở lại bất cứ lúc nào.', async function () {
          await VanFlow.API.softDelete('writingTasks', id);
          VanFlow.UI.toast('Đã hủy đề viết.', 'info');
          loadAll();
        });
      });
    });
    doc.querySelectorAll('[data-restore-task]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        await VanFlow.API.restore('writingTasks', btn.getAttribute('data-restore-task'), 'published');
        VanFlow.UI.toast('Đã khôi phục đề viết.', 'success');
        loadAll();
      });
    });
    doc.querySelectorAll('[data-track-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const t = tasks.find(function (item) { return item.id === btn.getAttribute('data-track-task'); });
        if (!t) return;
        const subs = submissions.filter(function (s) { return s.taskId === t.id; });
        const host = doc.getElementById('ta-progress-host');
        host.innerHTML =
          '<section class="card">' +
          '  <div class="card-header"><h3 class="card-title">Tiến độ nộp bài: ' + esc(t.title) + '</h3></div>' +
          '  <div class="card-body">' +
               (subs.length
                 ? subs.map(function (s) {
                     const stu = userMap[s.studentId];
                     return (
                       '<div class="row-between" style="padding:10px 0;border-bottom:1px solid var(--color-border)">' +
                       '  <div><strong>' + esc(stu ? stu.fullName : s.studentId) + '</strong> • ' + s.wordCount + ' từ ' + VanFlow.UI.statusBadge(s.status) + '</div>' +
                       '  <a href="teacher-grading.html?submissionId=' + encodeURIComponent(s.id) + '" class="btn btn-sm btn-primary">Mở chấm bài →</a>' +
                       '</div>'
                     );
                   }).join('')
                 : '<p class="text-sm text-muted">Chưa có học sinh nào nộp bài cho đề này.</p>') +
          '  </div>' +
          '</section>';
        host.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function openTaskModal(existing) {
    const isEdit = Boolean(existing);
    const esc = VanFlow.UI.escapeHtml;
    const defaultDate = isEdit && existing.dueDate ? existing.dueDate.slice(0, 10) : '2026-12-28';

    const bodyHtml =
      '<form id="ta-modal-form" class="stack-sm" novalidate>' +
      '  <div class="form-group"><label class="form-label">Tiêu đề đề bài <span class="required-mark">*</span></label>' +
      '    <input type="text" name="title" class="form-control" value="' + esc(isEdit ? existing.title : '') + '" required><div class="form-error"></div></div>' +
      '  <div class="grid-2">' +
      '    <div class="form-group"><label class="form-label">Tác phẩm</label>' +
      '      <select name="workId" class="form-select">' +
             works.map(function (w) {
               return '<option value="' + w.id + '"' + (isEdit && existing.workId === w.id ? ' selected' : '') + '>' + esc(w.title) + '</option>';
             }).join('') +
      '      </select></div>' +
      '    <div class="form-group"><label class="form-label">Khung dàn ý mẫu</label>' +
      '      <select name="outlineId" class="form-select">' +
      '        <option value="">-- Không bắt buộc --</option>' +
               outlines.map(function (o) {
                 return '<option value="' + o.id + '"' + (isEdit && existing.outlineId === o.id ? ' selected' : '') + '>' + esc(o.title) + '</option>';
               }).join('') +
      '      </select></div>' +
      '  </div>' +
      '  <div class="grid-3">' +
      '    <div class="form-group"><label class="form-label">Lớp <span class="required-mark">*</span></label>' +
      '      <input type="text" name="className" class="form-control" value="' + esc(isEdit ? existing.className : '12A1') + '" required><div class="form-error"></div></div>' +
      '    <div class="form-group"><label class="form-label">Số từ tối thiểu</label>' +
      '      <input type="number" name="minWords" class="form-control" value="' + (isEdit ? existing.minWords : 300) + '" required><div class="form-error"></div></div>' +
      '    <div class="form-group"><label class="form-label">Hạn nộp <span class="required-mark">*</span></label>' +
      '      <input type="date" name="dueDate" class="form-control" value="' + defaultDate + '" required><div class="form-error"></div></div>' +
      '  </div>' +
      '  <div class="form-group"><label class="form-label">Yêu cầu chi tiết <span class="required-mark">*</span></label>' +
      '    <textarea name="prompt" class="form-textarea" rows="3" required>' + esc(isEdit ? existing.prompt : '') + '</textarea><div class="form-error"></div></div>' +
      '</form>';

    VanFlow.UI.openModal({
      title: isEdit ? 'Chỉnh sửa đề viết' : 'Giao đề viết mới',
      bodyHtml: bodyHtml,
      actions: [
        { label: 'Hủy', className: 'btn-secondary' },
        {
          label: isEdit ? 'Lưu đề bài' : 'Xuất bản đề bài',
          className: 'btn-primary',
          onClick: async function (close) {
            const form = doc.getElementById('ta-modal-form');
            const rules = {
              title: { required: true, minLength: 5 },
              className: { required: true },
              minWords: { required: true, numberRange: [50, 3000] },
              dueDate: { required: true, futureDate: true },
              prompt: { required: true, minLength: 15 }
            };
            if (!VanFlow.Validator.validateForm(form, rules).valid) return;

            const user = VanFlow.Auth.getCurrentUser();
            const payload = {
              title: form.title.value.trim(),
              workId: form.workId.value,
              outlineId: form.outlineId.value,
              teacherId: user.id,
              className: form.className.value.trim(),
              minWords: Number(form.minWords.value),
              dueDate: new Date(form.dueDate.value + 'T23:59:00').toISOString(),
              prompt: form.prompt.value.trim(),
              rubric: [
                { key: 'content', label: 'Nội dung & Luận điểm', max: 4 },
                { key: 'structure', label: 'Kết cấu & Mạch lạc', max: 3 },
                { key: 'expression', label: 'Diễn đạt & Dùng từ', max: 2 },
                { key: 'creativity', label: 'Sáng tạo & Liên hệ', max: 1 }
              ],
              status: 'published'
            };

            if (isEdit) await VanFlow.API.update('writingTasks', existing.id, payload);
            else await VanFlow.API.create('writingTasks', payload);

            VanFlow.UI.toast(isEdit ? 'Đã cập nhật đề viết.' : 'Đã giao đề viết mới cho lớp.', 'success');
            close();
            loadAll();
          }
        }
      ]
    });
  }

  init();
})(window);
