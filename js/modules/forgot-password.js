/**
 * VănFlow — Forgot Password 2-Step Flow (js/modules/forgot-password.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  VanFlow.UI.applySavedPreferences();
  VanFlow.UI.initDemoBar();

  const step1Form = doc.getElementById('fp-step1-form');
  const step2Form = doc.getElementById('fp-step2-form');
  const stepDesc = doc.getElementById('fp-step-desc');
  const alertBox = doc.getElementById('fp-alert');
  const backBtn = doc.getElementById('fp-back-btn');

  let matchedUser = null;

  const step1Rules = {
    email: { required: true, email: true }
  };

  const step2Rules = {
    otp: {
      required: true,
      custom: function (val) {
        return val === '123456' ? '' : 'Mã xác nhận mô phỏng phải là 123456.';
      }
    },
    newPassword: { required: true, minLength: 6 },
    confirmPassword: {
      required: true,
      matchField: 'newPassword',
      matchMessage: 'Mật khẩu xác nhận chưa trùng khớp.'
    }
  };

  VanFlow.Validator.bindLiveClear(step1Form, step1Rules);
  VanFlow.Validator.bindLiveClear(step2Form, step2Rules);

  function showAlert(msg, isError) {
    alertBox.className = isError ? 'state-box is-error mb-4' : 'card card-body mb-4';
    alertBox.style.padding = '12px 14px';
    alertBox.textContent = msg;
  }

  step1Form.addEventListener('submit', async function (e) {
    e.preventDefault();
    alertBox.className = 'hidden';

    const check = VanFlow.Validator.validateForm(step1Form, step1Rules);
    if (!check.valid) return;

    const email = step1Form.email.value.trim().toLowerCase();
    const users = await VanFlow.API.list('users', { ignoreSim: true });
    const found = users.find(function (u) {
      return String(u.email || '').toLowerCase() === email;
    });

    if (!found) {
      showAlert('Không tìm thấy tài khoản nào ứng với email này trong hệ thống.', true);
      return;
    }

    matchedUser = found;
    step1Form.classList.add('hidden');
    step2Form.classList.remove('hidden');
    stepDesc.textContent = 'Bước 2/2: Nhập mã xác nhận (123456) và mật khẩu mới cho ' + found.email;
    showAlert('Đã gửi mã xác nhận mô phỏng (123456) tới ' + found.email, false);
  });

  backBtn.addEventListener('click', function () {
    matchedUser = null;
    step2Form.classList.add('hidden');
    step1Form.classList.remove('hidden');
    alertBox.className = 'hidden';
    stepDesc.textContent = 'Bước 1/2: Nhập email tài khoản của bạn.';
  });

  step2Form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!matchedUser) return;

    const check = VanFlow.Validator.validateForm(step2Form, step2Rules);
    if (!check.valid) return;

    await VanFlow.API.update('users', matchedUser.id, {
      password: step2Form.newPassword.value
    });

    VanFlow.UI.toast('Đặt lại mật khẩu thành công! Đang chuyển về trang Đăng nhập...', 'success');
    setTimeout(function () {
      global.location.href = 'login.html';
    }, 800);
  });
})(window);
