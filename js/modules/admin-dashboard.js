/**
 * VănFlow — Admin System Overview Dashboard (js/modules/admin-dashboard.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'admin-dashboard',
      pageTitle: 'Tổng quan hệ thống (Admin)',
      subtitle: 'Giám sát người dùng, kho tác phẩm, đề viết và tình trạng vận hành',
      allowedRoles: ['admin']
    });
    if (!ok) return;

    const root = doc.getElementById('admin-dashboard-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);

    try {
      const [users, works, genres, tasks, submissions, quizResults] = await Promise.all([
        VanFlow.API.list('users'),
        VanFlow.API.list('works'),
        VanFlow.API.list('genres'),
        VanFlow.API.list('writingTasks'),
        VanFlow.API.list('essaySubmissions'),
        VanFlow.API.list('quizResults')
      ]);

      const activeUsers = users.filter(function (u) { return u.status === 'active'; });
      const studentCount = users.filter(function (u) { return u.role === 'student'; }).length;
      const teacherCount = users.filter(function (u) { return u.role === 'teacher'; }).length;
      const adminCount = users.filter(function (u) { return u.role === 'admin'; }).length;
      const totalUsers = Math.max(1, users.length);

      root.innerHTML =
        '<section class="grid-4">' +
        '  <div class="stat-card"><div class="stat-label">Tổng tài khoản</div><div class="stat-value">' + users.length + '</div><div class="stat-hint">Đang hoạt động: ' + activeUsers.length + ' • <a href="admin-user-management.html">Quản lý →</a></div></div>' +
        '  <div class="stat-card"><div class="stat-label">Kho tác phẩm</div><div class="stat-value">' + works.length + '</div><div class="stat-hint">Trên ' + genres.length + ' thể loại • <a href="admin-config.html">Cấu hình →</a></div></div>' +
        '  <div class="stat-card"><div class="stat-label">Đề viết &amp; Bài nộp</div><div class="stat-value">' + submissions.length + '</div><div class="stat-hint">Thuộc ' + tasks.length + ' đề bài giao</div></div>' +
        '  <div class="stat-card"><div class="stat-label">Lượt làm Quiz</div><div class="stat-value">' + quizResults.length + '</div><div class="stat-hint">Nguồn: ' + VanFlow.UI.escapeHtml(VanFlow.API.getMode()) + '</div></div>' +
        '</section>' +
        '<div class="grid-2">' +
        '  <section class="card">' +
        '    <div class="card-header"><h2 class="card-title">Phân bổ tài khoản theo vai trò</h2></div>' +
        '    <div class="card-body stack-md">' +
               renderBar('Học sinh', studentCount, totalUsers) +
               renderBar('Giáo viên', teacherCount, totalUsers) +
               renderBar('Quản trị viên', adminCount, totalUsers) +
        '    </div>' +
        '  </section>' +
        '  <section class="card">' +
        '    <div class="card-header"><h2 class="card-title">Tình trạng học liệu gần đây</h2></div>' +
        '    <div class="card-body stack-sm">' +
               works.slice(0, 5).map(function (w) {
                 return (
                   '<div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--color-border)">' +
                   '  <div><strong>' + VanFlow.UI.escapeHtml(w.title) + '</strong><div class="text-xs text-muted">' + VanFlow.UI.escapeHtml(w.author) + ' • Cập nhật ' + VanFlow.UI.formatDate(w.updatedAt) + '</div></div>' +
                      VanFlow.UI.statusBadge(w.status) +
                   '</div>'
                 );
               }).join('') +
        '    </div>' +
        '  </section>' +
        '</div>';
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', init);
    }
  }

  function renderBar(label, count, total) {
    const pct = Math.round((count / total) * 100);
    return (
      '<div class="bar-chart-row">' +
      '  <span>' + label + '</span>' +
      '  <div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '  <strong>' + count + ' (' + pct + '%)</strong>' +
      '</div>'
    );
  }

  init();
})(window);
