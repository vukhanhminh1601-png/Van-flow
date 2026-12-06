/**
 * VănFlow — Teacher Rubric Grading Room & AI-2 Pre-Grading (js/modules/teacher-grading.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  const QUICK_TAGS = [
    'Bám sát trọng tâm',
    'Bố cục mạch lạc',
    'Dẫn chứng chọn lọc',
    'Diễn đạt giàu cảm xúc',
    'Cần bổ sung dẫn chứng',
    'Bài viết còn ngắn'
  ];

  let submissions = [];
  let tasks = [];
  let users = [];
  let filterStatus = 'all';
  let filterTask = 'all';
  let selectedSubId = '';
  let activeQuickTags = [];

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'teacher-grading',
      pageTitle: 'Phòng chấm bài theo Rubric',
      subtitle: 'Chấm 4 tiêu chí chuẩn, gắn thẻ nhận xét nhanh và hỗ trợ phân tích AI-2',
      allowedRoles: ['teacher']
    });
    if (!ok) return;

    await loadAll();
  }

  async function loadAll() {
    const root = doc.getElementById('teacher-grading-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);
    try {
      const res = await Promise.all([
        VanFlow.API.list('essaySubmissions'),
        VanFlow.API.list('writingTasks', { ignoreSim: true }),
        VanFlow.API.list('users', { ignoreSim: true })
      ]);
      submissions = res[0].filter(function (s) { return s.status !== 'draft'; });
      tasks = res[1];
      users = res[2];

      const params = new URLSearchParams(global.location.search);
      const reqId = params.get('submissionId');
      if (reqId && submissions.some(function (s) { return s.id === reqId; })) {
        selectedSubId = reqId;
      }

      renderGradingRoom();
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', loadAll);
    }
  }

  function renderGradingRoom() {
    const root = doc.getElementById('teacher-grading-root');
    const esc = VanFlow.UI.escapeHtml;
    const taskMap = {};
    tasks.forEach(function (t) { taskMap[t.id] = t; });
    const userMap = {};
    users.forEach(function (u) { userMap[u.id] = u; });

    const filtered = submissions.filter(function (s) {
      if (filterTask !== 'all' && s.taskId !== filterTask) return false;
      if (filterStatus === 'waiting' && !(s.status === 'submitted' || s.status === 'late')) return false;
      if (filterStatus === 'graded' && s.status !== 'graded') return false;
      if (filterStatus === 'revision_requested' && s.status !== 'revision_requested') return false;
      return true;
    });

    if (!filtered.length) {
      root.innerHTML =
        renderFilterBarHtml() +
        VanFlow.UI.renderEmptyState({
          title: 'Không có bài nộp nào phù hợp bộ lọc',
          description: 'Hãy thử đổi bộ lọc trạng thái hoặc chọn đề bài khác.',
          ctaLabel: filterStatus !== 'all' || filterTask !== 'all' ? 'Hiện tất cả bài nộp' : ''
        });
      bindFilterBar();
      const cta = root.querySelector('[data-state-cta]');
      if (cta) {
        cta.addEventListener('click', function () {
          filterStatus = 'all';
          filterTask = 'all';
          renderGradingRoom();
        });
      }
      return;
    }

    let currentSub = filtered.find(function (s) { return s.id === selectedSubId; }) || filtered[0];
    selectedSubId = currentSub.id;
    activeQuickTags = Array.isArray(currentSub.quickTags) ? currentSub.quickTags.slice() : [];

    const task = taskMap[currentSub.taskId] || { title: 'Đề viết', minWords: 250 };
    const student = userMap[currentSub.studentId] || { fullName: 'Học sinh', className: '12A1' };
    const r = currentSub.rubricScores || { content: 3.0, structure: 2.25, expression: 1.5, creativity: 0.75 };
    const totalInit = Number((r.content + r.structure + r.expression + r.creativity).toFixed(2));

    root.innerHTML =
      renderFilterBarHtml(filtered, currentSub, taskMap, userMap) +
      '<div class="split-view">' +
      '  <section class="card">' +
      '    <div class="card-header">' +
      '      <div>' +
      '        <div class="row-wrap">' +
      '          <h2 class="card-title">' + esc(student.fullName) + ' (' + esc(student.className || '12A1') + ')</h2>' +
                 VanFlow.UI.statusBadge(currentSub.status) +
      '        </div>' +
      '        <div class="text-xs text-muted mt-2">' + esc(task.title) + ' • ' + currentSub.wordCount + ' từ • Nộp lúc ' + VanFlow.UI.formatDateTime(currentSub.submittedAt) + '</div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="card-body reading-prose" style="white-space:pre-line;max-height:600px;overflow-y:auto">' +
             esc(currentSub.content) +
      '    </div>' +
      '  </section>' +
      '  <section class="stack-md">' +
      '    <div class="card">' +
      '      <div class="card-header">' +
      '        <h2 class="card-title">AI-2: Chấm sơ bộ &amp; Kiểm tra diễn đạt</h2>' +
      '        <button type="button" class="btn btn-sm btn-primary" id="tg-ai-btn">Phân tích bài làm</button>' +
      '      </div>' +
      '      <div class="card-body" id="tg-ai-box">' +
      '        <span class="text-xs text-muted">AI-2 kiểm tra dung lượng, số đoạn, từ nối nghị luận, lặp từ và gợi ý dải điểm Rubric.</span>' +
      '      </div>' +
      '    </div>' +
      '    <form id="tg-rubric-form" class="card" novalidate>' +
      '      <div class="card-header">' +
      '        <h2 class="card-title">Bảng điểm Rubric 4 tiêu chí</h2>' +
      '        <div class="rubric-score-total" id="tg-total-score">' + totalInit + ' / 10</div>' +
      '      </div>' +
      '      <div class="card-body stack-md">' +
      '        <div class="rubric-row">' +
      '          <div><strong>1. Nội dung &amp; Luận điểm</strong><div class="text-xs text-muted">Tối đa 4.0 điểm</div></div>' +
      '          <div class="form-group" style="margin:0"><input type="number" step="0.25" min="0" max="4" name="content" id="rb-content" class="form-control" value="' + r.content + '" required><div class="form-error"></div></div>' +
      '        </div>' +
      '        <div class="rubric-row">' +
      '          <div><strong>2. Kết cấu &amp; Mạch lạc</strong><div class="text-xs text-muted">Tối đa 3.0 điểm</div></div>' +
      '          <div class="form-group" style="margin:0"><input type="number" step="0.25" min="0" max="3" name="structure" id="rb-structure" class="form-control" value="' + r.structure + '" required><div class="form-error"></div></div>' +
      '        </div>' +
      '        <div class="rubric-row">' +
      '          <div><strong>3. Diễn đạt &amp; Dùng từ</strong><div class="text-xs text-muted">Tối đa 2.0 điểm</div></div>' +
      '          <div class="form-group" style="margin:0"><input type="number" step="0.25" min="0" max="2" name="expression" id="rb-expression" class="form-control" value="' + r.expression + '" required><div class="form-error"></div></div>' +
      '        </div>' +
      '        <div class="rubric-row" style="border-bottom:none">' +
      '          <div><strong>4. Sáng tạo &amp; Liên hệ</strong><div class="text-xs text-muted">Tối đa 1.0 điểm</div></div>' +
      '          <div class="form-group" style="margin:0"><input type="number" step="0.25" min="0" max="1" name="creativity" id="rb-creativity" class="form-control" value="' + r.creativity + '" required><div class="form-error"></div></div>' +
      '        </div>' +
      '        <div>' +
      '          <div class="form-label text-xs">Thẻ nhận xét nhanh (Quick Tags)</div>' +
      '          <div class="row-wrap" id="tg-quick-tags">' +
                   QUICK_TAGS.map(function (tag) {
                     const active = activeQuickTags.indexOf(tag) !== -1;
                     return '<button type="button" class="tag-chip' + (active ? ' is-active' : '') + '" data-tag="' + esc(tag) + '">' + esc(tag) + '</button>';
                   }).join('') +
      '          </div>' +
      '        </div>' +
      '        <div class="form-group" style="margin:0">' +
      '          <label class="form-label" for="tg-feedback">Lời phê tổng kết của giáo viên <span class="required-mark">*</span></label>' +
      '          <textarea id="tg-feedback" name="teacherFeedback" class="form-textarea" rows="3" placeholder="Nhập nhận xét chi tiết cho học sinh..." required>' + esc(currentSub.teacherFeedback || '') + '</textarea>' +
      '          <div class="form-error" aria-live="polite"></div>' +
      '        </div>' +
      '        <div class="row-between">' +
      '          <button type="button" class="btn btn-secondary" id="tg-request-revision">Yêu cầu sửa lại</button>' +
      '          <button type="submit" class="btn btn-primary">Lưu &amp; Công bố điểm</button>' +
      '        </div>' +
      '      </div>' +
      '    </form>' +
      '  </section>' +
      '</div>';

    bindFilterBar();
    bindGradingEvents(currentSub, task);
  }

  function renderFilterBarHtml(filtered, currentSub, taskMap, userMap) {
    const esc = VanFlow.UI.escapeHtml;
    return (
      '<div class="card">' +
      '  <div class="card-body row-between">' +
      '    <div class="row-wrap">' +
      '      <select id="tg-filter-status" class="form-select" style="width:auto" aria-label="Lọc theo trạng thái">' +
      '        <option value="all"' + (filterStatus === 'all' ? ' selected' : '') + '>Tất cả bài nộp</option>' +
      '        <option value="waiting"' + (filterStatus === 'waiting' ? ' selected' : '') + '>Chờ chấm / Nộp muộn</option>' +
      '        <option value="graded"' + (filterStatus === 'graded' ? ' selected' : '') + '>Đã chấm</option>' +
      '        <option value="revision_requested"' + (filterStatus === 'revision_requested' ? ' selected' : '') + '>Yêu cầu sửa lại</option>' +
      '      </select>' +
      '      <select id="tg-filter-task" class="form-select" style="width:auto;max-width:300px" aria-label="Lọc theo đề bài">' +
      '        <option value="all">Tất cả đề bài</option>' +
               tasks.map(function (t) {
                 return '<option value="' + t.id + '"' + (filterTask === t.id ? ' selected' : '') + '>' + esc(t.title) + '</option>';
               }).join('') +
      '      </select>' +
      '    </div>' +
           (filtered && filtered.length
             ? '<div class="row-wrap">' +
               '  <label class="form-label text-xs" for="tg-sub-select" style="margin:0">Chọn bài làm:</label>' +
               '  <select id="tg-sub-select" class="form-select" style="width:auto">' +
                    filtered.map(function (s) {
                      const stu = userMap[s.studentId];
                      const t = taskMap[s.taskId];
                      return '<option value="' + s.id + '"' + (s.id === currentSub.id ? ' selected' : '') + '>' +
                        esc((stu ? stu.fullName : s.studentId) + ' — ' + (t ? t.title.slice(0, 32) : '')) + '</option>';
                    }).join('') +
               '  </select>' +
               '</div>'
             : '') +
      '  </div>' +
      '</div>'
    );
  }

  function bindFilterBar() {
    doc.getElementById('tg-filter-status').addEventListener('change', function (e) {
      filterStatus = e.target.value;
      renderGradingRoom();
    });
    doc.getElementById('tg-filter-task').addEventListener('change', function (e) {
      filterTask = e.target.value;
      renderGradingRoom();
    });
    const subSel = doc.getElementById('tg-sub-select');
    if (subSel) {
      subSel.addEventListener('change', function (e) {
        selectedSubId = e.target.value;
        renderGradingRoom();
      });
    }
  }

  function bindGradingEvents(currentSub, task) {
    const form = doc.getElementById('tg-rubric-form');
    const cEl = doc.getElementById('rb-content');
    const sEl = doc.getElementById('rb-structure');
    const eEl = doc.getElementById('rb-expression');
    const crEl = doc.getElementById('rb-creativity');
    const totalEl = doc.getElementById('tg-total-score');

    const rules = {
      content: { required: true, numberRange: [0, 4] },
      structure: { required: true, numberRange: [0, 3] },
      expression: { required: true, numberRange: [0, 2] },
      creativity: { required: true, numberRange: [0, 1] },
      teacherFeedback: { required: true, minLength: 10 }
    };
    VanFlow.Validator.bindLiveClear(form, rules);

    const updateTotal = function () {
      const sum = Number(cEl.value || 0) + Number(sEl.value || 0) + Number(eEl.value || 0) + Number(crEl.value || 0);
      totalEl.textContent = sum.toFixed(2) + ' / 10';
    };
    [cEl, sEl, eEl, crEl].forEach(function (inp) { inp.addEventListener('input', updateTotal); });

    doc.querySelectorAll('#tg-quick-tags .tag-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tag = btn.getAttribute('data-tag');
        const idx = activeQuickTags.indexOf(tag);
        if (idx === -1) activeQuickTags.push(tag);
        else activeQuickTags.splice(idx, 1);
        btn.classList.toggle('is-active');
      });
    });

    async function saveGrade(nextStatus) {
      if (!VanFlow.Validator.validateForm(form, rules).valid) return;
      const rubricScores = {
        content: Number(cEl.value),
        structure: Number(sEl.value),
        expression: Number(eEl.value),
        creativity: Number(crEl.value)
      };
      const totalScore = Number(
        (rubricScores.content + rubricScores.structure + rubricScores.expression + rubricScores.creativity).toFixed(2)
      );

      await VanFlow.API.update('essaySubmissions', currentSub.id, {
        rubricScores: rubricScores,
        totalScore: totalScore,
        quickTags: activeQuickTags,
        teacherFeedback: form.teacherFeedback.value.trim(),
        status: nextStatus
      });

      await VanFlow.API.create('notifications', {
        userId: currentSub.studentId,
        type: 'grade',
        title: nextStatus === 'graded'
          ? 'Bài viết đã có điểm: ' + totalScore + '/10'
          : 'Giáo viên yêu cầu chỉnh sửa bài viết',
        message: 'Đề: ' + task.title + ' — ' + form.teacherFeedback.value.trim(),
        link: 'student-writing.html',
        read: false,
        status: 'active'
      });

      VanFlow.UI.toast(
        nextStatus === 'graded' ? 'Đã công bố điểm ' + totalScore + '/10 cho học sinh.' : 'Đã gửi yêu cầu sửa lại bài viết.',
        'success'
      );
      loadAll();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      saveGrade('graded');
    });
    doc.getElementById('tg-request-revision').addEventListener('click', function () {
      saveGrade('revision_requested');
    });

    async function runAiPreGrade() {
      const aiBox = doc.getElementById('tg-ai-box');
      aiBox.innerHTML = VanFlow.UI.renderSkeleton(3);
      const res = await VanFlow.AISim.preGradeEssay({
        content: currentSub.content,
        minWords: task.minWords || 250
      });

      if (!res.ok) {
        VanFlow.AISim.renderAIErrorBox(aiBox, res, {
          onEdit: function () { VanFlow.UI.toast('Bài viết hiện có ít từ, hãy chấm trực tiếp trên Rubric.', 'info'); },
          onRetry: runAiPreGrade,
          onManual: function () { cEl.focus(); }
        });
        return;
      }

      const d = res.data;
      const esc = VanFlow.UI.escapeHtml;
      aiBox.innerHTML =
        '<div class="ai-result-box stack-sm">' +
        '  <div class="row-between">' +
        '    <strong>Gợi ý điểm AI-2: ' + d.suggestedTotal + ' / 10</strong>' +
        '    <span class="badge badge-gold">' + d.metrics.wordCount + ' từ • ' + d.metrics.paragraphCount + ' đoạn</span>' +
        '  </div>' +
        '  <div class="text-xs">' + esc(d.suggestedFeedback) + '</div>' +
        '  <div class="text-xs text-muted"><strong>Giải thích:</strong> ' + esc(res.explanation) + '</div>' +
        '  <div class="row-wrap">' +
        '    <button type="button" class="btn btn-sm btn-primary" id="tg-ai-apply">Áp dụng điểm &amp; nhận xét</button>' +
        '    <button type="button" class="btn btn-sm btn-ghost" id="tg-ai-dismiss">Bỏ qua</button>' +
        '  </div>' +
        '</div>';

      doc.getElementById('tg-ai-apply').addEventListener('click', function () {
        cEl.value = d.suggestedRubric.content;
        sEl.value = d.suggestedRubric.structure;
        eEl.value = d.suggestedRubric.expression;
        crEl.value = d.suggestedRubric.creativity;
        form.teacherFeedback.value = d.suggestedFeedback;
        updateTotal();
        VanFlow.UI.toast('Đã áp dụng gợi ý AI-2. Giáo viên có thể chỉnh sửa lại trước khi công bố.', 'success');
      });
      doc.getElementById('tg-ai-dismiss').addEventListener('click', function () {
        aiBox.innerHTML = '<span class="text-xs text-muted">Đã bỏ qua gợi ý AI-2.</span>';
      });
    }

    doc.getElementById('tg-ai-btn').addEventListener('click', runAiPreGrade);
  }

  init();
})(window);
