/**
 * VănFlow — Login Page Logic (js/modules/login.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  VanFlow.UI.applySavedPreferences();
  VanFlow.UI.initDemoBar();

  const form = doc.getElementById('login-form');
  const alertBox = doc.getElementById('login-alert');
  const passwordInput = doc.getElementById('password');
  const toggleBtn = doc.getElementById('toggle-password-btn');

  const rules = {
    email: { required: true, email: true },
    password: { required: true, minLength: 6 }
  };

  VanFlow.Validator.bindLiveClear(form, rules);

  function showAlert(msg) {
    alertBox.className = 'state-box is-error mb-4';
    alertBox.style.padding = '12px 14px';
    alertBox.textContent = msg;
  }

  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', function () {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      toggleBtn.textContent = isPassword ? 'Ẩn' : 'Hiện';
    });
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    alertBox.className = 'hidden';

    const check = VanFlow.Validator.validateForm(form, rules);
    if (!check.valid) return;

    const email = form.email.value.trim();
    const password = form.password.value;
    const res = await VanFlow.Auth.login(email, password);
    if (!res.ok) {
      showAlert(res.message);
      return;
    }

    VanFlow.UI.toast('Đăng nhập thành công! Chào ' + res.user.fullName, 'success');
    setTimeout(function () {
      global.location.href = VanFlow.Auth.getDashboardUrl(res.user.role);
    }, 350);
  });

  doc.querySelectorAll('[data-quick-role]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const role = btn.getAttribute('data-quick-role');
      const res = await VanFlow.Auth.quickLogin(role);
      if (!res.ok) {
        showAlert(res.message || 'Không thể đăng nhập nhanh.');
        return;
      }
      VanFlow.UI.toast('Đã đăng nhập nhanh với vai trò ' + VanFlow.Auth.getRoleLabel(role), 'success');
      setTimeout(function () {
        global.location.href = VanFlow.Auth.getDashboardUrl(role);
      }, 300);
    });
  });
})(window);
