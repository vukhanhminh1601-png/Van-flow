/**
 * VănFlow — Profile Page Logic (js/modules/profile.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'profile',
      pageTitle: 'Hồ sơ cá nhân',
      subtitle: 'Thông tin tài khoản, thống kê học tập/giảng dạy và bảo mật',
      allowedRoles: ['student', 'teacher', 'admin']
    });
    if (!ok) return;

    const container = doc.getElementById('profile-container');
    container.innerHTML = VanFlow.UI.renderSkeleton(4);

    try {
      const sessionUser = VanFlow.Auth.getCurrentUser();
      const [user, submissions, quizResults, works] = await Promise.all([
        VanFlow.API.getById('users', sessionUser.id),
        VanFlow.API.list('essaySubmissions'),
        VanFlow.API.list('quizResults'),
        VanFlow.API.list('works')
      ]);

      if (!user) {
        container.innerHTML = VanFlow.UI.renderEmptyState({
          title: 'Không tìm thấy hồ sơ',
          description: 'Dữ liệu hồ sơ cá nhân hiện trống hoặc đang bật chế độ Empty trên Demo Control Bar.'
        });
        return;
      }

      const roleStatsHtml = buildRoleStats(user, submissions, quizResults, works);
      container.innerHTML =
        '<section class="profile-banner">' +
        '  <div class="profile-avatar-lg">' + VanFlow.UI.escapeHtml(user.avatarText || 'VF') + '</div>' +
        '  <div style="flex:1">' +
        '    <div class="row-wrap">' +
        '      <h1 style="font-size:1.6rem">' + VanFlow.UI.escapeHtml(user.fullName) + '</h1>' +
               VanFlow.UI.statusBadge(user.status) +
        '    </div>' +
        '    <div class="text-sm text-muted mt-2">' +
               VanFlow.UI.escapeHtml(VanFlow.Auth.getRoleLabel(user.role)) +
               (user.className ? ' • Lớp/Đơn vị: ' + VanFlow.UI.escapeHtml(user.className) : '') +
               (user.school ? ' • ' + VanFlow.UI.escapeHtml(user.school) : '') +
        '    </div>' +
        '    <p class="text-sm mt-2" style="margin-bottom:0">' + VanFlow.UI.escapeHtml(user.bio || 'Chưa có giới thiệu cá nhân.') + '</p>' +
        '  </div>' +
        '</section>' +
        roleStatsHtml +
        '<div class="grid-2">' +
        '  <section class="card">' +
        '    <div class="card-header"><h2 class="card-title">Cập nhật thông tin cá nhân</h2></div>' +
        '    <form id="profile-info-form" class="card-body" novalidate>' +
        '      <div class="form-group">' +
        '        <label class="form-label" for="pf-fullname">Họ và tên <span class="required-mark">*</span></label>' +
        '        <input type="text" id="pf-fullname" name="fullName" class="form-control" value="' + VanFlow.UI.escapeHtml(user.fullName) + '" required>' +
        '        <div class="form-error" aria-live="polite"></div>' +
        '      </div>' +
        '      <div class="form-group">' +
        '        <label class="form-label" for="pf-email">Email đăng nhập</label>' +
        '        <input type="email" id="pf-email" class="form-control" value="' + VanFlow.UI.escapeHtml(user.email) + '" disabled>' +
        '        <div class="form-hint">Liên hệ Quản trị viên nếu cần đổi địa chỉ email hệ thống.</div>' +
        '      </div>' +
        '      <div class="grid-2">' +
        '        <div class="form-group">' +
        '          <label class="form-label" for="pf-class">Lớp / Tổ chuyên môn</label>' +
        '          <input type="text" id="pf-class" name="className" class="form-control" value="' + VanFlow.UI.escapeHtml(user.className || '') + '">' +
        '          <div class="form-error" aria-live="polite"></div>' +
        '        </div>' +
        '        <div class="form-group">' +
        '          <label class="form-label" for="pf-school">Trường THPT</label>' +
        '          <input type="text" id="pf-school" name="school" class="form-control" value="' + VanFlow.UI.escapeHtml(user.school || '') + '">' +
        '          <div class="form-error" aria-live="polite"></div>' +
        '        </div>' +
        '      </div>' +
        '      <div class="form-group">' +
        '        <label class="form-label" for="pf-bio">Giới thiệu ngắn</label>' +
        '        <textarea id="pf-bio" name="bio" class="form-textarea" rows="3">' + VanFlow.UI.escapeHtml(user.bio || '') + '</textarea>' +
        '        <div class="form-error" aria-live="polite"></div>' +
        '      </div>' +
        '      <button type="submit" class="btn btn-primary">Lưu thay đổi</button>' +
        '    </form>' +
        '  </section>' +
        '  <section class="card">' +
        '    <div class="card-header"><h2 class="card-title">Đổi mật khẩu</h2></div>' +
        '    <form id="profile-pw-form" class="card-body" novalidate>' +
        '      <div class="form-group">' +
        '        <label class="form-label" for="pw-current">Mật khẩu hiện tại <span class="required-mark">*</span></label>' +
        '        <input type="password" id="pw-current" name="currentPassword" class="form-control" required>' +
        '        <div class="form-error" aria-live="polite"></div>' +
        '      </div>' +
        '      <div class="form-group">' +
        '        <label class="form-label" for="pw-new">Mật khẩu mới <span class="required-mark">*</span></label>' +
        '        <input type="password" id="pw-new" name="newPassword" class="form-control" required>' +
        '        <div class="form-error" aria-live="polite"></div>' +
        '      </div>' +
        '      <div class="form-group">' +
        '        <label class="form-label" for="pw-confirm">Xác nhận mật khẩu mới <span class="required-mark">*</span></label>' +
        '        <input type="password" id="pw-confirm" name="confirmPassword" class="form-control" required>' +
        '        <div class="form-error" aria-live="polite"></div>' +
        '      </div>' +
        '      <button type="submit" class="btn btn-secondary">Cập nhật mật khẩu</button>' +
        '    </form>' +
        '  </section>' +
        '</div>';

      bindForms(user);
    } catch (err) {
      container.innerHTML = VanFlow.UI.renderErrorState({
        description: err.message
      });
      const retryBtn = container.querySelector('[data-state-retry]');
      if (retryBtn) retryBtn.addEventListener('click', init);
    }
  }

  function buildRoleStats(user, submissions, quizResults, works) {
    if (user.role === 'student') {
      const mySubs = submissions.filter(function (s) { return s.studentId === user.id; });
      const graded = mySubs.filter(function (s) { return typeof s.totalScore === 'number'; });
      const avg = graded.length
        ? (graded.reduce(function (sum, s) { return sum + s.totalScore; }, 0) / graded.length).toFixed(2)
        : '—';
      const myQuizzes = quizResults.filter(function (q) { return q.studentId === user.id; });
      return (
        '<section class="grid-3">' +
        '  <div class="stat-card"><div class="stat-label">Bài viết đã tạo/nộp</div><div class="stat-value">' + mySubs.length + '</div><div class="stat-hint">Bao gồm nháp và bài đã chấm</div></div>' +
        '  <div class="stat-card"><div class="stat-label">Điểm viết trung bình</div><div class="stat-value">' + avg + '</div><div class="stat-hint">Trên thang điểm 10 Rubric</div></div>' +
        '  <div class="stat-card"><div class="stat-label">Lượt hoàn thành Quiz</div><div class="stat-value">' + myQuizzes.length + '</div><div class="stat-hint">Lịch sử ôn tập kiến thức</div></div>' +
        '</section>'
      );
    }
    if (user.role === 'teacher') {
      const myWorks = works.filter(function (w) { return w.authorId === user.id; });
      const pending = submissions.filter(function (s) { return s.status === 'submitted' || s.status === 'late'; });
      const graded = submissions.filter(function (s) { return s.status === 'graded'; });
      return (
        '<section class="grid-3">' +
        '  <div class="stat-card"><div class="stat-label">Tác phẩm biên soạn</div><div class="stat-value">' + myWorks.length + '</div><div class="stat-hint">Kho học liệu đang phụ trách</div></div>' +
        '  <div class="stat-card"><div class="stat-label">Bài đang chờ chấm</div><div class="stat-value">' + pending.length + '</div><div class="stat-hint">Cần phản hồi theo Rubric</div></div>' +
        '  <div class="stat-card"><div class="stat-label">Bài đã hoàn tất chấm</div><div class="stat-value">' + graded.length + '</div><div class="stat-hint">Đã công bố điểm cho học sinh</div></div>' +
        '</section>'
      );
    }
    return (
      '<section class="grid-3">' +
      '  <div class="stat-card"><div class="stat-label">Tổng số tác phẩm</div><div class="stat-value">' + works.length + '</div><div class="stat-hint">Trong cơ sở dữ liệu VănFlow</div></div>' +
      '  <div class="stat-card"><div class="stat-label">Tổng bài nộp</div><div class="stat-value">' + submissions.length + '</div><div class="stat-hint">Toàn hệ thống</div></div>' +
      '  <div class="stat-card"><div class="stat-label">Lượt thi Quiz</div><div class="stat-value">' + quizResults.length + '</div><div class="stat-hint">Dữ liệu học tập ghi nhận</div></div>' +
      '</section>'
    );
  }

  function bindForms(user) {
    const infoForm = doc.getElementById('profile-info-form');
    const infoRules = {
      fullName: { required: true, minLength: 2, maxLength: 80 }
    };
    VanFlow.Validator.bindLiveClear(infoForm, infoRules);

    infoForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const check = VanFlow.Validator.validateForm(infoForm, infoRules);
      if (!check.valid) return;

      const fullName = infoForm.fullName.value.trim();
      const parts = fullName.split(/\s+/);
      const initials = parts.length >= 2
        ? (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase()
        : fullName.slice(0, 2).toUpperCase();

      await VanFlow.API.update('users', user.id, {
        fullName: fullName,
        className: infoForm.className.value.trim(),
        school: infoForm.school.value.trim(),
        bio: infoForm.bio.value.trim(),
        avatarText: initials
      });
      await VanFlow.Auth.refreshSession();
      VanFlow.UI.toast('Đã lưu thông tin hồ sơ cá nhân.', 'success');
      init();
    });

    const pwForm = doc.getElementById('profile-pw-form');
    const pwRules = {
      currentPassword: {
        required: true,
        custom: function (val) {
          return val === user.password ? '' : 'Mật khẩu hiện tại chưa chính xác.';
        }
      },
      newPassword: { required: true, minLength: 6 },
      confirmPassword: {
        required: true,
        matchField: 'newPassword',
        matchMessage: 'Mật khẩu xác nhận không khớp.'
      }
    };
    VanFlow.Validator.bindLiveClear(pwForm, pwRules);

    pwForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const check = VanFlow.Validator.validateForm(pwForm, pwRules);
      if (!check.valid) return;

      await VanFlow.API.update('users', user.id, {
        password: pwForm.newPassword.value
      });
      user.password = pwForm.newPassword.value;
      pwForm.reset();
      VanFlow.UI.toast('Đổi mật khẩu thành công!', 'success');
    });
  }

  init();
})(window);
