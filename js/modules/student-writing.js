/**
 * VănFlow — Student Writing Studio & Rubric Feedback Viewer (js/modules/student-writing.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  let tasks = [];
  let works = [];
  let outlines = [];
  let submissions = [];
  let currentTask = null;
  let currentOutlineId = '';

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'student-writing',
      pageTitle: 'Phòng viết bài nghị luận',
      subtitle: 'Soạn bài đối chiếu dàn ý, đếm số từ tự động, nộp bài và xem Rubric chấm điểm',
      allowedRoles: ['student']
    });
    if (!ok) return;

    const root = doc.getElementById('student-writing-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);

    try {
      const [allTasks, allWorks, allOutlines, allSubs] = await Promise.all([
        VanFlow.API.list('writingTasks'),
        VanFlow.API.list('works'),
        VanFlow.API.list('outlines'),
        VanFlow.API.list('essaySubmissions')
      ]);

      tasks = allTasks.filter(function (t) { return t.status === 'published'; });
      works = allWorks;
      outlines = allOutlines;
      submissions = allSubs;

      if (!tasks.length) {
        root.innerHTML = VanFlow.UI.renderEmptyState({
          title: 'Chưa có đề viết được giao',
          description: 'Hiện giáo viên chưa xuất bản bài tập viết nào.'
        });
        return;
      }

      const params = new URLSearchParams(global.location.search);
      const reqTaskId = params.get('taskId');
      const reqWorkId = params.get('workId');
      const reqOutlineId = params.get('outlineId');

      currentTask =
        tasks.find(function (t) { return t.id === reqTaskId; }) ||
        tasks.find(function (t) { return t.workId === reqWorkId; }) ||
        tasks[0];

      currentOutlineId = reqOutlineId || currentTask.outlineId || '';
      renderStudio();
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', init);
    }
  }

  function renderStudio() {
    const root = doc.getElementById('student-writing-root');
    const esc = VanFlow.UI.escapeHtml;
    const user = VanFlow.Auth.getCurrentUser();

    const sub = submissions.find(function (s) {
      return s.taskId === currentTask.id && s.studentId === user.id;
    });
    const currentStatus = sub ? sub.status : 'pending';
    const isLocked = currentStatus === 'graded' || currentStatus === 'submitted' || currentStatus === 'late';

    const work = works.find(function (w) { return w.id === currentTask.workId; });
    const relatedOutlines = outlines.filter(function (o) {
      return o.workId === currentTask.workId && (o.isTemplate || o.authorId === user.id);
    });
    const refOutline =
      relatedOutlines.find(function (o) { return o.id === (sub && sub.outlineId ? sub.outlineId : currentOutlineId); }) ||
      relatedOutlines[0] ||
      null;
    if (refOutline && !currentOutlineId) currentOutlineId = refOutline.id;

    const initialContent = sub ? sub.content : '';
    const words = VanFlow.Validator.countWords(initialContent);
    const minWords = currentTask.minWords || 250;

    root.innerHTML =
      '<div class="card">' +
      '  <div class="card-body row-between">' +
      '    <div class="row-wrap" style="flex:1">' +
      '      <label class="form-label" for="sw-task-select" style="margin:0">Đề viết:</label>' +
      '      <select id="sw-task-select" class="form-select" style="max-width:460px">' +
               tasks.map(function (t) {
                 return '<option value="' + t.id + '"' + (t.id === currentTask.id ? ' selected' : '') + '>' + esc(t.title) + '</option>';
               }).join('') +
      '      </select>' +
      '    </div>' +
      '    <div class="row-wrap">' +
             VanFlow.UI.statusBadge(currentStatus) +
      '      <span class="text-xs text-muted">Hạn nộp: <strong>' + VanFlow.UI.formatDate(currentTask.dueDate) + '</strong></span>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div class="writing-layout">' +
      '  <section class="stack-md">' +
      '    <div class="card">' +
      '      <div class="card-header">' +
      '        <div>' +
      '          <h2 class="card-title">' + esc(currentTask.title) + '</h2>' +
      '          <div class="text-xs text-muted mt-2">Tác phẩm: ' + esc(work ? work.title : '—') + ' • Yêu cầu tối thiểu: ' + minWords + ' từ</div>' +
      '        </div>' +
      '        <a href="student-outline.html?workId=' + encodeURIComponent(currentTask.workId) + '" class="btn btn-sm btn-outline">Mở lại trang Dàn ý</a>' +
      '      </div>' +
      '      <form id="sw-writing-form" class="card-body stack-md" novalidate>' +
      '        <div class="literary-quote" style="font-style:normal;font-size:0.95rem">' +
      '          <strong>Yêu cầu đề bài:</strong> ' + esc(currentTask.prompt) +
      '        </div>' +
      '        <div class="word-counter-bar">' +
      '          <span>Số từ hiện tại: <strong id="sw-word-count">' + words + '</strong> / ' + minWords + ' từ tối thiểu</span>' +
      '          <span id="sw-word-status" class="badge ' + (words >= minWords ? 'badge-active' : 'badge-warning') + '">' +
                   (words >= minWords ? 'Đạt độ dài gợi ý' : 'Cần viết thêm') +
      '          </span>' +
      '        </div>' +
      '        <div class="form-group" style="margin-bottom:0">' +
      '          <label class="form-label" for="sw-content">Nội dung bài làm <span class="required-mark">*</span></label>' +
      '          <textarea id="sw-content" name="content" class="form-textarea reading-prose" rows="14" placeholder="Bắt đầu viết bài nghị luận theo dàn ý..."' + (isLocked ? ' readonly' : '') + '>' + esc(initialContent) + '</textarea>' +
      '          <div class="form-error" aria-live="polite"></div>' +
      '        </div>' +
      '        <div class="row-between">' +
      '          <span class="text-xs text-muted">' +
                   (sub && sub.updatedAt ? 'Cập nhật lần cuối: ' + VanFlow.UI.formatDateTime(sub.updatedAt) : 'Chưa có bản lưu nháp.') +
      '          </span>' +
      '          <div class="row-wrap">' +
      (isLocked
        ? '<span class="text-xs text-muted">Bài đã nộp/chấm — không thể chỉnh sửa trừ khi giáo viên yêu cầu sửa lại.</span>'
        : '<button type="button" class="btn btn-secondary" id="sw-save-draft">Lưu nháp</button>' +
          '<button type="submit" class="btn btn-primary">' + (currentStatus === 'revision_requested' ? 'Nộp lại bài đã sửa' : 'Nộp bài cho giáo viên') + '</button>') +
      '          </div>' +
      '        </div>' +
      '      </form>' +
      '    </div>' +
           renderFeedbackCard(sub) +
      '  </section>' +
      '  <aside class="card">' +
      '    <div class="card-header">' +
      '      <h3 class="card-title">Dàn ý đối chiếu</h3>' +
      '    </div>' +
      '    <div class="card-body stack-md">' +
      '      <div class="form-group" style="margin-bottom:0">' +
      '        <label class="form-label text-xs" for="sw-outline-select">Chọn dàn ý tham chiếu</label>' +
      '        <select id="sw-outline-select" class="form-select">' +
                 (relatedOutlines.length
                   ? relatedOutlines.map(function (o) {
                       return '<option value="' + o.id + '"' + (refOutline && o.id === refOutline.id ? ' selected' : '') + '>' +
                         esc((o.isTemplate ? '[Mẫu GV] ' : '[Của tôi] ') + o.title) + '</option>';
                     }).join('')
                   : '<option value="">Chưa có dàn ý</option>') +
      '        </select>' +
      '      </div>' +
      '      <div id="sw-outline-preview">' + renderOutlinePreviewHtml(refOutline) + '</div>' +
      '    </div>' +
      '  </aside>' +
      '</div>';

    bindStudioEvents(sub, minWords);
  }

  function renderOutlinePreviewHtml(outline) {
    const esc = VanFlow.UI.escapeHtml;
    if (!outline) {
      return '<p class="text-sm text-muted">Chưa có dàn ý nào cho tác phẩm này. Bạn có thể tạo ở mục Lập dàn ý.</p>';
    }
    return (
      '<div class="stack-sm text-sm">' +
      '  <div><strong>Mở bài:</strong> <span class="text-muted">' + esc(outline.intro) + '</span></div>' +
         (outline.points || []).map(function (p) {
           return (
             '<div style="padding:10px;border:1px solid var(--color-border);border-radius:var(--radius-md);background:var(--color-bg-primary)">' +
             '  <strong>' + esc(p.title) + '</strong>' +
             '  <ul class="text-xs text-muted" style="margin:6px 0 0 16px">' +
                  (p.evidences || []).map(function (ev) { return '<li>' + esc(ev) + '</li>'; }).join('') +
             '  </ul>' +
             '</div>'
           );
         }).join('') +
      '  <div><strong>Nghệ thuật:</strong> <span class="text-muted">' + esc(outline.artSection) + '</span></div>' +
      '  <div><strong>Kết bài:</strong> <span class="text-muted">' + esc(outline.conclusion) + '</span></div>' +
      '</div>'
    );
  }

  function renderFeedbackCard(sub) {
    const esc = VanFlow.UI.escapeHtml;
    if (!sub || (!sub.rubricScores && !sub.teacherFeedback)) {
      return '';
    }
    const r = sub.rubricScores || {};
    const tags = (sub.quickTags || []).map(function (t) {
      return '<span class="badge badge-gold">' + esc(t) + '</span>';
    }).join(' ');

    return (
      '<div class="card">' +
      '  <div class="card-header">' +
      '    <h3 class="card-title">Kết quả chấm điểm &amp; Nhận xét theo Rubric</h3>' +
      (typeof sub.totalScore === 'number'
        ? '<span class="rubric-score-total" style="font-size:1.6rem">' + sub.totalScore + ' / 10</span>'
        : '') +
      '  </div>' +
      '  <div class="card-body stack-md">' +
           (sub.rubricScores
             ? '<div class="grid-4">' +
               '  <div class="stat-card"><div class="stat-label">Nội dung (4đ)</div><div class="stat-value" style="font-size:1.5rem">' + r.content + '</div></div>' +
               '  <div class="stat-card"><div class="stat-label">Kết cấu (3đ)</div><div class="stat-value" style="font-size:1.5rem">' + r.structure + '</div></div>' +
               '  <div class="stat-card"><div class="stat-label">Diễn đạt (2đ)</div><div class="stat-value" style="font-size:1.5rem">' + r.expression + '</div></div>' +
               '  <div class="stat-card"><div class="stat-label">Sáng tạo (1đ)</div><div class="stat-value" style="font-size:1.5rem">' + r.creativity + '</div></div>' +
               '</div>'
             : '') +
      (tags ? '<div class="row-wrap">' + tags + '</div>' : '') +
      '    <div class="analysis-box"><strong>Lời phê của giáo viên:</strong> ' + esc(sub.teacherFeedback || 'Chưa có lời phê.') + '</div>' +
      '  </div>' +
      '</div>'
    );
  }

  function bindStudioEvents(existingSub, minWords) {
    doc.getElementById('sw-task-select').addEventListener('change', function (e) {
      const next = tasks.find(function (t) { return t.id === e.target.value; });
      if (next) {
        currentTask = next;
        currentOutlineId = next.outlineId || '';
        renderStudio();
      }
    });

    doc.getElementById('sw-outline-select').addEventListener('change', function (e) {
      currentOutlineId = e.target.value;
      const found = outlines.find(function (o) { return o.id === currentOutlineId; });
      doc.getElementById('sw-outline-preview').innerHTML = renderOutlinePreviewHtml(found);
    });

    const contentEl = doc.getElementById('sw-content');
    const countEl = doc.getElementById('sw-word-count');
    const statusEl = doc.getElementById('sw-word-status');
    contentEl.addEventListener('input', function () {
      const w = VanFlow.Validator.countWords(contentEl.value);
      countEl.textContent = w;
      statusEl.className = 'badge ' + (w >= minWords ? 'badge-active' : 'badge-warning');
      statusEl.textContent = w >= minWords ? 'Đạt độ dài gợi ý' : 'Cần viết thêm';
      VanFlow.Validator.setFieldError(contentEl, '');
    });

    const saveDraftBtn = doc.getElementById('sw-save-draft');
    if (saveDraftBtn) {
      saveDraftBtn.addEventListener('click', async function () {
        const text = contentEl.value.trim();
        if (!text) {
          VanFlow.Validator.setFieldError(contentEl, 'Hãy nhập ít nhất một vài dòng trước khi lưu nháp.');
          return;
        }
        await upsertSubmission(existingSub, text, 'draft', false);
        VanFlow.UI.toast('Đã lưu nháp bài viết.', 'success');
      });
    }

    const form = doc.getElementById('sw-writing-form');
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!saveDraftBtn) return;

      const text = contentEl.value.trim();
      const words = VanFlow.Validator.countWords(text);
      if (words < 30) {
        VanFlow.Validator.setFieldError(contentEl, 'Bài nộp cần tối thiểu 30 từ (hiện có ' + words + ' từ).');
        contentEl.focus();
        return;
      }

      const isLate = new Date() > new Date(currentTask.dueDate);
      const nextStatus = isLate ? 'late' : 'submitted';

      const doSubmit = async function () {
        await upsertSubmission(existingSub, text, nextStatus, true);
        VanFlow.UI.toast('Đã nộp bài thành công! Giáo viên đã nhận thông báo.', 'success');
      };

      if (words < minWords) {
        VanFlow.UI.confirmModal(
          'Bài của bạn hiện có ' + words + ' từ, ít hơn gợi ý ' + minWords + ' từ. Bạn vẫn muốn nộp bài?',
          doSubmit,
          'Xác nhận nộp bài'
        );
      } else {
        doSubmit();
      }
    });
  }

  async function upsertSubmission(existingSub, content, status, notifyTeacher) {
    const user = VanFlow.Auth.getCurrentUser();
    const wordCount = VanFlow.Validator.countWords(content);
    const now = new Date().toISOString();
    const payload = {
      taskId: currentTask.id,
      studentId: user.id,
      outlineId: currentOutlineId,
      content: content,
      wordCount: wordCount,
      submittedAt: status === 'draft' ? null : now,
      status: status
    };

    if (existingSub) {
      await VanFlow.API.update('essaySubmissions', existingSub.id, payload);
    } else {
      await VanFlow.API.create('essaySubmissions', Object.assign({
        rubricScores: null,
        totalScore: null,
        quickTags: [],
        teacherFeedback: ''
      }, payload));
    }

    if (notifyTeacher && currentTask.teacherId) {
      await VanFlow.API.create('notifications', {
        userId: currentTask.teacherId,
        type: 'submission',
        title: user.fullName + ' vừa nộp bài: ' + currentTask.title,
        message: 'Bài làm gồm ' + wordCount + ' từ (' + (status === 'late' ? 'Nộp muộn' : 'Đúng hạn') + ').',
        link: 'teacher-grading.html',
        read: false,
        status: 'active'
      });
    }

    submissions = await VanFlow.API.list('essaySubmissions', { ignoreSim: true });
    renderStudio();
  }

  init();
})(window);
