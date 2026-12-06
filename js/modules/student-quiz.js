/**
 * VănFlow — Student Quiz & Instant Analytical Feedback (js/modules/student-quiz.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  const CAT_LABELS = {
    plot: 'Cốt truyện',
    character: 'Nhân vật',
    art: 'Nghệ thuật',
    theme: 'Chủ đề tư tưởng'
  };

  let works = [];
  let questions = [];
  let quizResults = [];
  let filterWorkId = 'all';
  let filterCat = 'all';
  let useTimer = false;
  let timerHandle = null;
  let elapsedSec = 0;

  let activeDeck = [];
  let currentIndex = 0;
  let answers = {}; // { questionId: chosenIndex }

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'student-quiz',
      pageTitle: 'Quiz ôn tập kiến thức',
      subtitle: 'Làm trắc nghiệm theo tác phẩm, xem gợi ý phân tích ngay sau mỗi câu và thống kê điểm yếu',
      allowedRoles: ['student']
    });
    if (!ok) return;

    const root = doc.getElementById('student-quiz-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);

    try {
      const [allWorks, allQuestions, allResults] = await Promise.all([
        VanFlow.API.list('works'),
        VanFlow.API.list('quizQuestions'),
        VanFlow.API.list('quizResults')
      ]);

      works = allWorks.filter(function (w) { return w.status === 'published'; });
      questions = allQuestions.filter(function (q) { return q.status === 'active'; });
      quizResults = allResults;

      const params = new URLSearchParams(global.location.search);
      const reqWork = params.get('workId');
      if (reqWork && works.some(function (w) { return w.id === reqWork; })) {
        filterWorkId = reqWork;
      }

      if (!questions.length) {
        root.innerHTML = VanFlow.UI.renderEmptyState({
          title: 'Chưa có câu hỏi trắc nghiệm',
          description: 'Ngân hàng câu hỏi hiện đang trống.'
        });
        return;
      }

      renderSetupAndHistory();
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', init);
    }
  }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function renderSetupAndHistory() {
    stopTimer();
    const root = doc.getElementById('student-quiz-root');
    const esc = VanFlow.UI.escapeHtml;
    const user = VanFlow.Auth.getCurrentUser();
    const workMap = {};
    works.forEach(function (w) { workMap[w.id] = w.title; });

    const matchingCount = questions.filter(function (q) {
      return (filterWorkId === 'all' || q.workId === filterWorkId) &&
             (filterCat === 'all' || q.category === filterCat);
    }).length;

    const myHistory = quizResults
      .filter(function (r) { return r.studentId === user.id; })
      .sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });

    root.innerHTML =
      '<div class="grid-2">' +
      '  <section class="card">' +
      '    <div class="card-header"><h2 class="card-title">Thiết lập bài ôn tập</h2></div>' +
      '    <div class="card-body stack-md">' +
      '      <div class="form-group" style="margin-bottom:0">' +
      '        <label class="form-label" for="sq-work">Chọn tác phẩm</label>' +
      '        <select id="sq-work" class="form-select">' +
      '          <option value="all">Tất cả tác phẩm (' + questions.length + ' câu)</option>' +
                 works.map(function (w) {
                   return '<option value="' + w.id + '"' + (w.id === filterWorkId ? ' selected' : '') + '>' + esc(w.title) + '</option>';
                 }).join('') +
      '        </select>' +
      '      </div>' +
      '      <div class="form-group" style="margin-bottom:0">' +
      '        <label class="form-label" for="sq-cat">Nhóm kiến thức</label>' +
      '        <select id="sq-cat" class="form-select">' +
      '          <option value="all">Tất cả nhóm kiến thức</option>' +
                 Object.keys(CAT_LABELS).map(function (k) {
                   return '<option value="' + k + '"' + (k === filterCat ? ' selected' : '') + '>' + esc(CAT_LABELS[k]) + '</option>';
                 }).join('') +
      '        </select>' +
      '      </div>' +
      '      <label class="row-wrap text-sm" style="cursor:pointer">' +
      '        <input type="checkbox" id="sq-timer"' + (useTimer ? ' checked' : '') + '> Bật bộ đếm thời gian làm bài' +
      '      </label>' +
      '      <div class="row-between">' +
      '        <span class="text-sm text-muted">Số câu phù hợp: <strong id="sq-match-count">' + matchingCount + '</strong> câu</span>' +
      '        <button type="button" class="btn btn-primary" id="sq-start-btn"' + (matchingCount === 0 ? ' disabled' : '') + '>Bắt đầu làm bài</button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +
      '  <section class="card">' +
      '    <div class="card-header"><h2 class="card-title">Lịch sử các lần làm Quiz</h2></div>' +
      '    <div class="card-body">' +
             (myHistory.length
               ? '<div class="table-wrap"><table class="data-table table-responsive-cards">' +
                 '<thead><tr><th>Tác phẩm</th><th>Kết quả</th><th>Điểm</th><th>Ngày làm</th></tr></thead><tbody>' +
                 myHistory.map(function (r) {
                   return '<tr>' +
                     '<td data-label="Tác phẩm">' + esc(workMap[r.workId] || 'Tổng hợp nhiều tác phẩm') + '</td>' +
                     '<td data-label="Kết quả">' + r.correctCount + '/' + r.totalQuestions + ' câu</td>' +
                     '<td data-label="Điểm"><span class="badge badge-completed">' + r.score + ' đ</span></td>' +
                     '<td data-label="Ngày làm">' + VanFlow.UI.formatDate(r.createdAt) + '</td>' +
                   '</tr>';
                 }).join('') +
                 '</tbody></table></div>'
               : '<p class="text-sm text-muted">Bạn chưa có lịch sử làm Quiz nào.</p>') +
      '    </div>' +
      '  </section>' +
      '</div>';

    doc.getElementById('sq-work').addEventListener('change', function (e) {
      filterWorkId = e.target.value;
      renderSetupAndHistory();
    });
    doc.getElementById('sq-cat').addEventListener('change', function (e) {
      filterCat = e.target.value;
      renderSetupAndHistory();
    });
    doc.getElementById('sq-timer').addEventListener('change', function (e) {
      useTimer = e.target.checked;
    });
    doc.getElementById('sq-start-btn').addEventListener('click', function () {
      const deck = questions.filter(function (q) {
        return (filterWorkId === 'all' || q.workId === filterWorkId) &&
               (filterCat === 'all' || q.category === filterCat);
      });
      startQuiz(deck);
    });
  }

  function startQuiz(deck) {
    activeDeck = deck.slice();
    currentIndex = 0;
    answers = {};
    elapsedSec = 0;
    stopTimer();
    if (useTimer) {
      timerHandle = setInterval(function () {
        elapsedSec++;
        const el = doc.getElementById('sq-clock');
        if (el) el.textContent = formatDuration(elapsedSec);
      }, 1000);
    }
    renderQuestion();
  }

  function renderQuestion() {
    const root = doc.getElementById('student-quiz-root');
    const esc = VanFlow.UI.escapeHtml;
    const q = activeDeck[currentIndex];
    const chosen = answers[q.id];
    const answered = typeof chosen === 'number';
    const pct = Math.round(((currentIndex + 1) / activeDeck.length) * 100);
    const work = works.find(function (w) { return w.id === q.workId; });

    root.innerHTML =
      '<div class="card" style="max-width:860px;margin:0 auto">' +
      '  <div class="card-header">' +
      '    <div class="row-wrap">' +
      '      <span class="badge badge-gold">Câu ' + (currentIndex + 1) + ' / ' + activeDeck.length + '</span>' +
      '      <span class="badge badge-pending">' + esc(CAT_LABELS[q.category] || q.category) + '</span>' +
      (work ? '<span class="text-xs text-muted">' + esc(work.title) + '</span>' : '') +
      '    </div>' +
      '    <div class="row-wrap">' +
      (useTimer ? '<span class="badge badge-archived" id="sq-clock">' + formatDuration(elapsedSec) + '</span>' : '') +
      '      <button type="button" class="btn btn-sm btn-ghost" id="sq-exit-btn">Thoát về danh sách</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="card-body stack-md">' +
      '    <div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '    <h2 style="font-size:1.35rem">' + esc(q.question) + '</h2>' +
      '    <div class="stack-sm" id="sq-options">' +
             q.options.map(function (opt, idx) {
               let cls = 'quiz-option';
               if (answered) {
                 if (idx === q.correctIndex) cls += ' is-correct';
                 else if (idx === chosen) cls += ' is-wrong';
               }
               return (
                 '<button type="button" class="' + cls + '" data-opt-idx="' + idx + '"' + (answered ? ' disabled' : '') + '>' +
                 '  <strong>' + String.fromCharCode(65 + idx) + '.</strong>' +
                 '  <span>' + esc(opt) + '</span>' +
                 '</button>'
               );
             }).join('') +
      '    </div>' +
           (answered
             ? '<div class="analysis-box stack-sm">' +
               '  <strong>' + (chosen === q.correctIndex ? '✓ Chính xác! Gợi ý phân tích:' : '✕ Chưa đúng. Gợi ý phân tích:') + '</strong>' +
               '  <p class="text-sm" style="margin:0">' + esc(q.explanation) + '</p>' +
               '  <div class="text-xs text-muted"><strong>Dẫn chứng đối chiếu:</strong> ' + esc(q.quote || '') + '</div>' +
               '  <div><a class="btn btn-sm btn-outline" href="student-work-view.html?workId=' + encodeURIComponent(q.workId) + '">Mở bản đồ tác phẩm →</a></div>' +
               '</div>'
             : '') +
      '    <div class="row-between">' +
      '      <button type="button" class="btn btn-secondary" id="sq-prev-btn"' + (currentIndex === 0 ? ' disabled' : '') + '>← Câu trước</button>' +
      '      <button type="button" class="btn btn-primary" id="sq-next-btn"' + (!answered ? ' disabled' : '') + '>' +
               (currentIndex === activeDeck.length - 1 ? 'Hoàn thành &amp; Xem kết quả' : 'Câu tiếp theo →') +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    doc.getElementById('sq-exit-btn').addEventListener('click', renderSetupAndHistory);
    doc.querySelectorAll('[data-opt-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        answers[q.id] = Number(btn.getAttribute('data-opt-idx'));
        renderQuestion();
      });
    });

    doc.getElementById('sq-prev-btn').addEventListener('click', function () {
      if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
      }
    });

    doc.getElementById('sq-next-btn').addEventListener('click', function () {
      if (currentIndex < activeDeck.length - 1) {
        currentIndex++;
        renderQuestion();
      } else {
        finishQuiz();
      }
    });
  }

  async function finishQuiz() {
    stopTimer();
    const user = VanFlow.Auth.getCurrentUser();
    let correctCount = 0;
    const wrongIds = [];
    const catTotals = { plot: [0, 0], character: [0, 0], art: [0, 0], theme: [0, 0] };

    activeDeck.forEach(function (q) {
      const cat = catTotals[q.category] ? q.category : 'plot';
      catTotals[cat][1]++;
      if (answers[q.id] === q.correctIndex) {
        correctCount++;
        catTotals[cat][0]++;
      } else {
        wrongIds.push(q.id);
      }
    });

    const score = Number(((correctCount / activeDeck.length) * 10).toFixed(2));
    const breakdown = {};
    Object.keys(catTotals).forEach(function (k) {
      const pair = catTotals[k];
      breakdown[k] = pair[1] > 0 ? Math.round((pair[0] / pair[1]) * 100) : 100;
    });

    const saved = await VanFlow.API.create('quizResults', {
      studentId: user.id,
      workId: filterWorkId === 'all' ? 'all' : filterWorkId,
      score: score,
      correctCount: correctCount,
      totalQuestions: activeDeck.length,
      durationSeconds: elapsedSec,
      breakdown: breakdown,
      wrongQuestionIds: wrongIds,
      status: 'completed'
    });
    quizResults.push(saved);

    const root = doc.getElementById('student-quiz-root');
    const esc = VanFlow.UI.escapeHtml;
    root.innerHTML =
      '<div class="card" style="max-width:820px;margin:0 auto">' +
      '  <div class="card-header">' +
      '    <h2 class="card-title">Tổng kết kết quả Quiz</h2>' +
      '    <span class="badge badge-completed">Đã lưu vào lịch sử</span>' +
      '  </div>' +
      '  <div class="card-body stack-lg">' +
      '    <div class="grid-3">' +
      '      <div class="stat-card"><div class="stat-label">Điểm số</div><div class="stat-value">' + score + '/10</div></div>' +
      '      <div class="stat-card"><div class="stat-label">Số câu đúng</div><div class="stat-value">' + correctCount + '/' + activeDeck.length + '</div></div>' +
      '      <div class="stat-card"><div class="stat-label">Thời gian</div><div class="stat-value">' + formatDuration(elapsedSec) + '</div></div>' +
      '    </div>' +
      '    <div class="stack-sm">' +
      '      <strong>Phân tích theo nhóm kiến thức</strong>' +
             Object.keys(CAT_LABELS).map(function (k) {
               const pct = breakdown[k];
               return (
                 '<div class="bar-chart-row">' +
                 '  <span>' + esc(CAT_LABELS[k]) + '</span>' +
                 '  <div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
                 '  <strong>' + pct + '%</strong>' +
                 '</div>'
               );
             }).join('') +
      '    </div>' +
      '    <div class="row-wrap">' +
             (wrongIds.length
               ? '<button type="button" class="btn btn-crimson" id="sq-retry-wrong">Làm lại ' + wrongIds.length + ' câu sai</button>'
               : '') +
      '      <button type="button" class="btn btn-primary" id="sq-restart-all">Làm lại từ đầu</button>' +
      '      <button type="button" class="btn btn-outline" id="sq-back-home">Về màn hình Quiz</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    const retryWrongBtn = doc.getElementById('sq-retry-wrong');
    if (retryWrongBtn) {
      retryWrongBtn.addEventListener('click', function () {
        const wrongDeck = activeDeck.filter(function (q) { return wrongIds.indexOf(q.id) !== -1; });
        startQuiz(wrongDeck);
      });
    }
    doc.getElementById('sq-restart-all').addEventListener('click', function () { startQuiz(activeDeck); });
    doc.getElementById('sq-back-home').addEventListener('click', renderSetupAndHistory);
  }

  init();
})(window);
