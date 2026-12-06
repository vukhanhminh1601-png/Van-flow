/**
 * VănFlow — Shared Client-Side Form Validator (js/validator.js)
 * Hiển thị lỗi inline ngay dưới trường nhập và cập nhật trạng thái aria-invalid.
 */
(function (global) {
  'use strict';

  const VanFlow = (global.VanFlow = global.VanFlow || {});

  function countWords(text) {
    const cleaned = String(text || '').trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).length;
  }

  function findErrorElement(fieldEl) {
    const group = fieldEl.closest('.form-group');
    if (!group) return null;
    let errEl = group.querySelector('.form-error');
    if (!errEl) {
      errEl = global.document.createElement('div');
      errEl.className = 'form-error';
      errEl.setAttribute('aria-live', 'polite');
      group.appendChild(errEl);
    }
    return errEl;
  }

  function setFieldError(fieldEl, message) {
    if (!fieldEl) return;
    const errEl = findErrorElement(fieldEl);
    if (message) {
      fieldEl.classList.add('is-invalid');
      fieldEl.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = message;
    } else {
      fieldEl.classList.remove('is-invalid');
      fieldEl.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  }

  function validateField(fieldEl, rule, formEl) {
    if (!fieldEl || !rule) return '';
    const rawValue = String(fieldEl.value || '');
    const value = rawValue.trim();

    if (rule.required && !value) {
      return rule.requiredMessage || 'Trường này không được để trống.';
    }
    if (!value && !rule.required) {
      return '';
    }
    if (rule.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return 'Định dạng email chưa hợp lệ (ví dụ: ten@vanflow.edu.vn).';
    }
    if (rule.minLength && value.length < rule.minLength) {
      return 'Cần nhập tối thiểu ' + rule.minLength + ' ký tự (hiện có ' + value.length + ').';
    }
    if (rule.maxLength && value.length > rule.maxLength) {
      return 'Không được vượt quá ' + rule.maxLength + ' ký tự.';
    }
    if (rule.wordCountMin) {
      const words = countWords(value);
      if (words < rule.wordCountMin) {
        return 'Nội dung cần tối thiểu ' + rule.wordCountMin + ' từ (hiện có ' + words + ' từ).';
      }
    }
    if (rule.numberRange) {
      const num = Number(value);
      if (Number.isNaN(num) || num < rule.numberRange[0] || num > rule.numberRange[1]) {
        return 'Giá trị phải nằm trong khoảng từ ' + rule.numberRange[0] + ' đến ' + rule.numberRange[1] + '.';
      }
    }
    if (rule.futureDate) {
      const chosen = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (isNaN(chosen.getTime()) || chosen < today) {
        return 'Hạn nộp phải từ hôm nay trở về sau.';
      }
    }
    if (rule.matchField && formEl) {
      const other = formEl.querySelector('[name="' + rule.matchField + '"], #' + rule.matchField);
      if (other && other.value !== rawValue) {
        return rule.matchMessage || 'Giá trị xác nhận chưa trùng khớp.';
      }
    }
    if (typeof rule.custom === 'function') {
      const customMsg = rule.custom(value, formEl);
      if (customMsg) return customMsg;
    }
    return '';
  }

  function validateForm(formEl, rulesMap) {
    if (!formEl || !rulesMap) return { valid: true, errors: {} };
    let firstInvalid = null;
    const errors = {};
    let valid = true;

    Object.keys(rulesMap).forEach(function (fieldKey) {
      const fieldEl = formEl.querySelector('[name="' + fieldKey + '"], #' + fieldKey);
      if (!fieldEl) return;
      const msg = validateField(fieldEl, rulesMap[fieldKey], formEl);
      setFieldError(fieldEl, msg);
      if (msg) {
        valid = false;
        errors[fieldKey] = msg;
        if (!firstInvalid) firstInvalid = fieldEl;
      }
    });

    if (firstInvalid && typeof firstInvalid.focus === 'function') {
      firstInvalid.focus();
    }
    return { valid: valid, errors: errors };
  }

  function bindLiveClear(formEl, rulesMap) {
    if (!formEl || !rulesMap) return;
    Object.keys(rulesMap).forEach(function (fieldKey) {
      const fieldEl = formEl.querySelector('[name="' + fieldKey + '"], #' + fieldKey);
      if (!fieldEl) return;
      const handler = function () {
        const msg = validateField(fieldEl, rulesMap[fieldKey], formEl);
        setFieldError(fieldEl, msg);
      };
      fieldEl.addEventListener('input', handler);
      fieldEl.addEventListener('change', handler);
    });
  }

  VanFlow.Validator = {
    countWords: countWords,
    setFieldError: setFieldError,
    validateField: validateField,
    validateForm: validateForm,
    bindLiveClear: bindLiveClear
  };
})(window);
