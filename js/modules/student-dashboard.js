/**
 * VănFlow — Student Dashboard Logic (js/modules/student-dashboard.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'student-dashboard',
      pageTitle: 'Tổng quan học tập',
      subtitle: 'Theo dõi đề bài được giao, tiến độ dàn ý, điểm viết và kết quả ôn tập Quiz',
      allowedRoles: ['student']
    });
    if (!ok) return;

    const root = doc.getElementById('student-dashboard-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);

    try {
      const user = VanFlow.Auth.getCurrentUser();
      const [works, tasks, submissions, quizResults, outlines] = await Promise.all([
        VanFlow.API.list('works'),
        VanFlow.API.list('writingTasks'),
        VanFlow.API.list('essaySubmissions'),
        VanFlow.API.list('quizResults'),
        VanFlow.API.list('outlines')
      ]);

      const publishedWorks = works.filter(function (w) { return w.status === 'published'; });
      const activeTasks = tasks.filter(function (t) { return t.status === 'published'; });
      const mySubs = submissions.filter(function (s) { return s.studentId === user.id; });
      const myQuizzes = quizResults.filter(function (q) { return q.studentId === user.id; });
      const myOutlines = outlines.filter(function (o) { return o.authorId === user.id; });

      const gradedSubs = mySubs.filter(function (s) { return typeof s.totalScore === 'number'; });
      const avgWriting = gradedSubs.length
        ? (gradedSubs.reduce(function (a, b) { return a + b.totalScore; }, 0) / gradedSubs.length).toFixed(2)
        : '—';
      const avgQuiz = myQuizzes.length
        ? (myQuizzes.reduce(function (a, b) { return a + b.score; }, 0) / myQuizzes.length).toFixed(2)
        : '—';

      const workMap = {};
      works.forEach(function (w) { workMap[w.id] = w; });

      const subByTask = {};
      mySubs.forEach(function (s) { subByTask[s.taskId] = s; });

      if (!activeTasks.length && !publishedWorks.length) {
        root.innerHTML = VanFlow.UI.renderEmptyState({
          title: 'Chưa có bài học hay đề viết nào',
          description: 'Dữ liệu học tập hiện đang trống.'
        });
        return;
      }

      root.innerHTML =
        '<section class="grid-4">' +
        '  <div class="stat-card"><div class="stat-label">Tác phẩm sẵn sàng</div><div class="stat-value">' + publishedWorks.length + '</div><div class="stat-hint"><a href="student-work-view.html">Mở bản đồ SVG →</a></div></div>' +
        '  <div class="stat-card"><div class="stat-label">Đề viết đang mở</div><div class="stat-value">' + activeTasks.length + '</div><div class="stat-hint">Đã nộp/chấm: ' + mySubs.length + ' bài</div></div>' +
        '  <div class="stat-card"><div class="stat-label">Điểm viết trung bình</div><div class="stat-value">' + avgWriting + '</div><div class="stat-hint">Theo Rubric 4 tiêu chí</div></div>' +
        '  <div class="stat-card"><div class="stat-label">Điểm Quiz trung bình</div><div class="stat-value">' + avgQuiz + '</div><div class="stat-hint">' + myQuizzes.length + ' lượt làm • ' + myOutlines.length + ' dàn ý riêng</div></div>' +
        '</section>' +
        '<section class="card">' +
        '  <div class="card-header">' +
        '    <h2 class="card-title">Danh sách bài tập viết được giao</h2>' +
        '    <a href="student-outline.html" class="btn btn-sm btn-outline">Lập dàn ý trước khi viết</a>' +
        '  </div>' +
        '  <div class="table-wrap">' +
        '    <table class="data-table table-responsive-cards">' +
        '      <thead><tr><th>Đề bài</th><th>Tác phẩm</th><th>Hạn nộp</th><th>Trạng thái của bạn</th><th>Điểm</th><th>Thao tác</th></tr></thead>' +
        '      <tbody>' +
               activeTasks.map(function (t) {
                 const sub = subByTask[t.id];
                 const status = sub ? sub.status : 'pending';
                 const score = sub && typeof sub.totalScore === 'number' ? sub.totalScore + '/10' : '—';
                 const w = workMap[t.workId];
                 return (
                   '<tr>' +
                   '  <td data-label="Đề bài"><strong>' + VanFlow.UI.escapeHtml(t.title) + '</strong></td>' +
                   '  <td data-label="Tác phẩm">' + VanFlow.UI.escapeHtml(w ? w.title : '—') + '</td>' +
                   '  <td data-label="Hạn nộp">' + VanFlow.UI.formatDate(t.dueDate) + '</td>' +
                   '  <td data-label="Trạng thái">' + VanFlow.UI.statusBadge(status) + '</td>' +
                   '  <td data-label="Điểm"><strong>' + score + '</strong></td>' +
                   '  <td data-label="Thao tác"><a class="btn btn-sm btn-primary" href="student-writing.html?taskId=' + encodeURIComponent(t.id) + '">' + (sub && sub.status === 'graded' ? 'Xem chấm điểm' : 'Mở bài viết') + '</a></td>' +
                   '</tr>'
                 );
               }).join('') +
        '      </tbody>' +
        '    </table>' +
        '  </div>' +
        '</section>' +
        '<div class="grid-2">' +
        '  <section class="card">' +
        '    <div class="card-header"><h2 class="card-title">Khám phá nhanh tác phẩm</h2><a href="student-work-view.html" class="btn btn-sm btn-ghost">Xem tất cả</a></div>' +
        '    <div class="card-body stack-sm">' +
               publishedWorks.slice(0, 4).map(function (w) {
                 return (
                   '<div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--color-border)">' +
                   '  <div><strong>' + VanFlow.UI.escapeHtml(w.title) + '</strong><div class="text-xs text-muted">' + VanFlow.UI.escapeHtml(w.author) + ' • ' + w.year + '</div></div>' +
                   '  <div class="row-wrap">' +
                   '    <a class="btn btn-sm btn-outline" href="student-work-view.html?workId=' + encodeURIComponent(w.id) + '">Bản đồ</a>' +
                   '    <a class="btn btn-sm btn-secondary" href="student-quiz.html?workId=' + encodeURIComponent(w.id) + '">Quiz</a>' +
                   '  </div>' +
                   '</div>'
                 );
               }).join('') +
        '    </div>' +
        '  </section>' +
        '  <section class="card">' +
        '    <div class="card-header"><h2 class="card-title">Kết quả Quiz gần đây</h2><a href="student-quiz.html" class="btn btn-sm btn-ghost">Luyện tập ngay</a></div>' +
        '    <div class="card-body stack-sm">' +
               (myQuizzes.length
                 ? myQuizzes.slice(-4).reverse().map(function (q) {
                     const w = workMap[q.workId];
                     return (
                       '<div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--color-border)">' +
                       '  <div><strong>' + VanFlow.UI.escapeHtml(w ? w.title : 'Tổng hợp') + '</strong><div class="text-xs text-muted">' + q.correctCount + '/' + q.totalQuestions + ' câu đúng • ' + VanFlow.UI.formatDate(q.createdAt) + '</div></div>' +
                       '  <span class="badge badge-completed">' + q.score + ' đ</span>' +
                       '</div>'
                     );
                   }).join('')
                 : '<p class="text-sm text-muted">Bạn chưa hoàn thành lượt Quiz nào.</p>') +
        '    </div>' +
        '  </section>' +
        '</div>';
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', init);
    }
  }

  init();
})(window);
