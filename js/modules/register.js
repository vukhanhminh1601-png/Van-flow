/**
 * VănFlow — Register Page Logic (js/modules/register.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  VanFlow.UI.applySavedPreferences();
  VanFlow.UI.initDemoBar();

  const form = doc.getElementById('register-form');
  const alertBox = doc.getElementById('reg-alert');
  const agreeBox = doc.getElementById('reg-agree');

  const rules = {
    fullName: { required: true, minLength: 2, maxLength: 80 },
    email: { required: true, email: true },
    role: { required: true },
    className: { required: true, minLength: 2 },
    password: { required: true, minLength: 6 },
    confirmPassword: {
      required: true,
      matchField: 'password',
      matchMessage: 'Mật khẩu xác nhận chưa trùng khớp.'
    },
    agree: {
      custom: function () {
        return agreeBox.checked ? '' : 'Vui lòng xác nhận đồng ý quy chuẩn sử dụng.';
      }
    }
  };

  VanFlow.Validator.bindLiveClear(form, rules);

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    alertBox.className = 'hidden';

    const check = VanFlow.Validator.validateForm(form, rules);
    if (!check.valid) return;

    const email = form.email.value.trim().toLowerCase();
    const existingUsers = await VanFlow.API.list('users', { ignoreSim: true });
    const duplicated = existingUsers.some(function (u) {
      return String(u.email || '').toLowerCase() === email;
    });

    if (duplicated) {
      VanFlow.Validator.setFieldError(form.email, 'Email này đã tồn tại trong hệ thống.');
      form.email.focus();
      return;
    }

    const fullName = form.fullName.value.trim();
    const parts = fullName.split(/\s+/);
    const avatarText = parts.length >= 2
      ? (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase()
      : fullName.slice(0, 2).toUpperCase();

    const created = await VanFlow.API.create('users', {
      fullName: fullName,
      email: email,
      password: form.password.value,
      role: form.role.value,
      className: form.className.value.trim(),
      school: 'THPT Chu Văn An',
      bio: 'Tài khoản mới đăng ký trên hệ thống VănFlow.',
      avatarText: avatarText,
      status: 'active'
    });

    await VanFlow.Auth.login(created.email, created.password);
    VanFlow.UI.toast('Đăng ký thành công! Chào mừng ' + created.fullName, 'success');
    setTimeout(function () {
      global.location.href = VanFlow.Auth.getDashboardUrl(created.role);
    }, 450);
  });
})(window);
