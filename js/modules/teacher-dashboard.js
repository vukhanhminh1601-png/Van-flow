/**
 * VănFlow — Teacher Dashboard Logic (js/modules/teacher-dashboard.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'teacher-dashboard',
      pageTitle: 'Tổng quan lớp học (Giáo viên)',
      subtitle: 'Thống kê điểm viết, tiến độ nộp bài và danh sách bài chờ chấm',
      allowedRoles: ['teacher']
    });
    if (!ok) return;

    const root = doc.getElementById('teacher-dashboard-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);

    try {
      const [works, tasks, submissions, users] = await Promise.all([
        VanFlow.API.list('works'),
        VanFlow.API.list('writingTasks'),
        VanFlow.API.list('essaySubmissions'),
        VanFlow.API.list('users', { ignoreSim: true })
      ]);

      const publishedWorks = works.filter(function (w) { return w.status === 'published'; });
      const activeTasks = tasks.filter(function (t) { return t.status === 'published'; });
      const waitingSubs = submissions.filter(function (s) {
        return s.status === 'submitted' || s.status === 'late';
      });
      const gradedSubs = submissions.filter(function (s) {
        return typeof s.totalScore === 'number';
      });
      const avgScore = gradedSubs.length
        ? (gradedSubs.reduce(function (a, b) { return a + b.totalScore; }, 0) / gradedSubs.length).toFixed(2)
        : '—';

      const userMap = {};
      users.forEach(function (u) { userMap[u.id] = u; });
      const taskMap = {};
      tasks.forEach(function (t) { taskMap[t.id] = t; });

      // Phân bổ phổ điểm
      const buckets = { gioixuat: 0, kha: 0, tb: 0, canco: 0 };
      gradedSubs.forEach(function (s) {
        if (s.totalScore >= 8) buckets.gioixuat++;
        else if (s.totalScore >= 6.5) buckets.kha++;
        else if (s.totalScore >= 5) buckets.tb++;
        else buckets.canco++;
      });
      const totalGraded = Math.max(1, gradedSubs.length);

      root.innerHTML =
        '<section class="grid-4">' +
        '  <div class="stat-card"><div class="stat-label">Tác phẩm đang giảng dạy</div><div class="stat-value">' + publishedWorks.length + '</div><div class="stat-hint"><a href="teacher-work-manage.html">Quản lý tác phẩm &amp; SVG →</a></div></div>' +
        '  <div class="stat-card"><div class="stat-label">Đề viết đang giao</div><div class="stat-value">' + activeTasks.length + '</div><div class="stat-hint"><a href="teacher-assignment.html">Giao đề &amp; theo dõi →</a></div></div>' +
        '  <div class="stat-card"><div class="stat-label">Bài đang chờ chấm</div><div class="stat-value">' + waitingSubs.length + '</div><div class="stat-hint"><a href="teacher-grading.html">Mở phòng chấm Rubric →</a></div></div>' +
        '  <div class="stat-card"><div class="stat-label">Điểm viết TB lớp</div><div class="stat-value">' + avgScore + '</div><div class="stat-hint">Trên ' + gradedSubs.length + ' bài đã chấm</div></div>' +
        '</section>' +
        '<div class="grid-2">' +
        '  <section class="card">' +
        '    <div class="card-header"><h2 class="card-title">Phổ điểm bài viết (Thang 10)</h2></div>' +
        '    <div class="card-body stack-md">' +
               renderBucketRow('Giỏi (8.0 – 10)', buckets.gioixuat, totalGraded) +
               renderBucketRow('Khá (6.5 – 7.9)', buckets.kha, totalGraded) +
               renderBucketRow('Trung bình (5.0 – 6.4)', buckets.tb, totalGraded) +
               renderBucketRow('Cần cố gắng (< 5.0)', buckets.canco, totalGraded) +
        '    </div>' +
        '  </section>' +
        '  <section class="card">' +
        '    <div class="card-header"><h2 class="card-title">Bài nộp cần chấm ngay</h2><a href="teacher-grading.html" class="btn btn-sm btn-outline">Tất cả bài nộp</a></div>' +
        '    <div class="card-body">' +
               (waitingSubs.length
                 ? '<div class="stack-sm">' +
                   waitingSubs.map(function (s) {
                     const stu = userMap[s.studentId];
                     const t = taskMap[s.taskId];
                     return (
                       '<div class="row-between" style="padding:10px 0;border-bottom:1px solid var(--color-border)">' +
                       '  <div>' +
                       '    <strong>' + VanFlow.UI.escapeHtml(stu ? stu.fullName : 'Học sinh') + '</strong> ' + VanFlow.UI.statusBadge(s.status) +
                       '    <div class="text-xs text-muted mt-2">' + VanFlow.UI.escapeHtml(t ? t.title : 'Đề viết') + ' • ' + s.wordCount + ' từ</div>' +
                       '  </div>' +
                       '  <a href="teacher-grading.html?submissionId=' + encodeURIComponent(s.id) + '" class="btn btn-sm btn-primary">Chấm ngay</a>' +
                       '</div>'
                     );
                   }).join('') +
                   '</div>'
                 : VanFlow.UI.renderEmptyState({
                     title: 'Không có bài nào đang chờ chấm',
                     description: 'Tất cả bài nộp hiện tại đã được chấm hoặc chưa có học sinh nộp mới.'
                   })) +
        '    </div>' +
        '  </section>' +
        '</div>';
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', init);
    }
  }

  function renderBucketRow(label, count, total) {
    const pct = Math.round((count / total) * 100);
    return (
      '<div class="bar-chart-row">' +
      '  <span class="text-xs">' + label + '</span>' +
      '  <div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '  <strong class="text-xs">' + count + ' bài</strong>' +
      '</div>'
    );
  }

  init();
})(window);
