/**
 * VănFlow — Shared UI Shell, Theme, Modals, Toasts & Demo Control Bar (js/ui.js)
 */
(function (global) {
  'use strict';

  const VanFlow = (global.VanFlow = global.VanFlow || {});
  const PREFS_KEY = 'vanflow_prefs_v1';

  const DEFAULT_PREFS = {
    theme: 'light',
    readingFontSize: 17,
    readingLineHeight: 1.75,
    emailAlerts: true,
    soundEffects: false
  };

  const STATUS_META = {
    active: { label: 'Đang hoạt động', cls: 'badge-active' },
    published: { label: 'Đã xuất bản', cls: 'badge-published' },
    draft: { label: 'Bản nháp', cls: 'badge-draft' },
    pending: { label: 'Chờ thực hiện', cls: 'badge-pending' },
    submitted: { label: 'Chờ chấm', cls: 'badge-submitted' },
    graded: { label: 'Đã chấm điểm', cls: 'badge-graded' },
    completed: { label: 'Hoàn thành', cls: 'badge-completed' },
    revision_requested: { label: 'Yêu cầu sửa lại', cls: 'badge-revision_requested' },
    late: { label: 'Nộp muộn', cls: 'badge-late' },
    rejected: { label: 'Từ chối', cls: 'badge-rejected' },
    disabled: { label: 'Đã vô hiệu hóa', cls: 'badge-disabled' },
    archived: { label: 'Đã lưu trữ', cls: 'badge-archived' },
    cancelled: { label: 'Đã hủy', cls: 'badge-cancelled' }
  };

  function getBasePath() {
    const path = (global.location && (global.location.pathname || global.location.href)) || '';
    return /\/pages\//i.test(path) ? '../' : '';
  }

  function escapeHtml(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getPrefs() {
    try {
      const raw = global.localStorage.getItem(PREFS_KEY);
      return raw ? Object.assign({}, DEFAULT_PREFS, JSON.parse(raw)) : Object.assign({}, DEFAULT_PREFS);
    } catch (e) {
      return Object.assign({}, DEFAULT_PREFS);
    }
  }

  function savePrefs(nextPrefs) {
    const merged = Object.assign({}, getPrefs(), nextPrefs);
    try {
      global.localStorage.setItem(PREFS_KEY, JSON.stringify(merged));
    } catch (e) {
      // ignore storage error
    }
    applySavedPreferences();
    return merged;
  }

  function applySavedPreferences() {
    const prefs = getPrefs();
    const root = global.document.documentElement;
    root.setAttribute('data-theme', prefs.theme === 'dark' ? 'dark' : 'light');
    root.style.setProperty('--reading-font-size', (prefs.readingFontSize || 17) + 'px');
    root.style.setProperty('--reading-line-height', String(prefs.readingLineHeight || 1.75));
    return prefs;
  }

  function toggleTheme() {
    const prefs = getPrefs();
    const next = prefs.theme === 'dark' ? 'light' : 'dark';
    savePrefs({ theme: next });
    const btn = global.document.getElementById('vf-theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', next === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối');
      btn.innerHTML = next === 'dark' ? iconSvg('sun') : iconSvg('moon');
    }
    toast('Đã chuyển sang chế độ ' + (next === 'dark' ? 'Đọc đêm (Dark)' : 'Giấy kem (Light)'), 'info');
    return next;
  }

  function iconSvg(name) {
    const icons = {
      home: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
      book: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      tree: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
      pen: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
      quiz: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      users: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      sliders: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
      bell: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
      user: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
      moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
      menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
      gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
      check: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>'
    };
    return icons[name] || icons.book;
  }

  function getNavConfig(role, base) {
    const common = [
      { id: 'notifications', label: 'Thông báo', href: base + 'pages/notifications.html', icon: 'bell', showCount: true },
      { id: 'profile', label: 'Hồ sơ cá nhân', href: base + 'pages/profile.html', icon: 'user' },
      { id: 'settings', label: 'Cài đặt đọc & Giao diện', href: base + 'pages/settings.html', icon: 'sliders' }
    ];

    if (role === 'student') {
      return {
        primary: [
          { id: 'student-dashboard', label: 'Tổng quan học tập', href: base + 'pages/student-dashboard.html', icon: 'home' },
          { id: 'student-work-view', label: 'Đọc & Bản đồ tác phẩm', href: base + 'pages/student-work-view.html', icon: 'book' },
          { id: 'student-outline', label: 'Lập dàn ý trực quan', href: base + 'pages/student-outline.html', icon: 'tree' },
          { id: 'student-writing', label: 'Phòng viết bài', href: base + 'pages/student-writing.html', icon: 'pen' },
          { id: 'student-quiz', label: 'Quiz ôn tập', href: base + 'pages/student-quiz.html', icon: 'quiz' }
        ],
        common: common
      };
    }

    if (role === 'teacher') {
      return {
        primary: [
          { id: 'teacher-dashboard', label: 'Tổng quan lớp học', href: base + 'pages/teacher-dashboard.html', icon: 'home' },
          { id: 'teacher-work-manage', label: 'Tác phẩm & Bản đồ SVG', href: base + 'pages/teacher-work-manage.html', icon: 'book' },
          { id: 'teacher-outline-build', label: 'Khung đề & Dàn ý mẫu', href: base + 'pages/teacher-outline-build.html', icon: 'tree' },
          { id: 'teacher-assignment', label: 'Giao bài & Theo dõi', href: base + 'pages/teacher-assignment.html', icon: 'pen' },
          { id: 'teacher-grading', label: 'Chấm bài Rubric', href: base + 'pages/teacher-grading.html', icon: 'check' }
        ],
        common: common
      };
    }

    if (role === 'admin') {
      return {
        primary: [
          { id: 'admin-dashboard', label: 'Tổng quan hệ thống', href: base + 'pages/admin-dashboard.html', icon: 'home' },
          { id: 'admin-user-management', label: 'Quản lý tài khoản', href: base + 'pages/admin-user-management.html', icon: 'users' },
          { id: 'admin-config', label: 'Thể loại & Cấu hình', href: base + 'pages/admin-config.html', icon: 'sliders' }
        ],
        common: common
      };
    }

    return {
      primary: [
        { id: 'home', label: 'Trang chủ VănFlow', href: base + 'index.html', icon: 'home' },
        { id: 'visitor-preview', label: 'Khám phá tác phẩm mẫu', href: base + 'pages/visitor-preview.html', icon: 'book' },
        { id: 'login', label: 'Đăng nhập hệ thống', href: base + 'pages/login.html', icon: 'user' },
        { id: 'register', label: 'Đăng ký tài khoản', href: base + 'pages/register.html', icon: 'pen' }
      ],
      common: [
        { id: 'settings', label: 'Cài đặt giao diện', href: base + 'pages/settings.html', icon: 'sliders' }
      ]
    };
  }

  function ensureToastContainer() {
    let el = global.document.getElementById('vf-toast-container');
    if (!el) {
      el = global.document.createElement('div');
      el.id = 'vf-toast-container';
      el.className = 'toast-container';
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('aria-atomic', 'true');
      global.document.body.appendChild(el);
    }
    return el;
  }

  function toast(message, type) {
    const container = ensureToastContainer();
    const item = global.document.createElement('div');
    const kind = type || 'info';
    item.className = 'toast toast-' + kind;
    item.setAttribute('role', 'status');
    item.innerHTML =
      '<span>' + escapeHtml(message) + '</span>' +
      '<button type="button" class="btn-ghost btn-sm" aria-label="Đóng thông báo">✕</button>';
    const closeBtn = item.querySelector('button');
    closeBtn.addEventListener('click', function () {
      item.remove();
    });
    container.appendChild(item);
    setTimeout(function () {
      if (item.parentNode) item.remove();
    }, 3800);
  }

  function closeModal() {
    const existing = global.document.getElementById('vf-modal-backdrop');
    if (existing) existing.remove();
  }

  function openModal(options) {
    closeModal();
    const opts = options || {};
    const backdrop = global.document.createElement('div');
    backdrop.id = 'vf-modal-backdrop';
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.innerHTML =
      '<div class="modal-box">' +
      '  <div class="modal-header">' +
      '    <h2 class="card-title">' + escapeHtml(opts.title || 'Thông báo') + '</h2>' +
      '    <button type="button" class="btn btn-ghost btn-sm" id="vf-modal-close" aria-label="Đóng hộp thoại">✕</button>' +
      '  </div>' +
      '  <div class="modal-body" id="vf-modal-body"></div>' +
      '  <div class="modal-footer" id="vf-modal-footer"></div>' +
      '</div>';

    const bodyEl = backdrop.querySelector('#vf-modal-body');
    if (typeof opts.bodyHtml === 'string') {
      bodyEl.innerHTML = opts.bodyHtml;
    } else if (opts.bodyEl) {
      bodyEl.appendChild(opts.bodyEl);
    }

    const footerEl = backdrop.querySelector('#vf-modal-footer');
    if (Array.isArray(opts.actions) && opts.actions.length) {
      opts.actions.forEach(function (act) {
        const btn = global.document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn ' + (act.className || 'btn-secondary');
        btn.textContent = act.label;
        btn.addEventListener('click', function () {
          if (typeof act.onClick === 'function') {
            act.onClick(closeModal);
          } else {
            closeModal();
          }
        });
        footerEl.appendChild(btn);
      });
    } else {
      footerEl.innerHTML = '<button type="button" class="btn btn-primary" id="vf-modal-ok">Đóng</button>';
      footerEl.querySelector('#vf-modal-ok').addEventListener('click', closeModal);
    }

    backdrop.querySelector('#vf-modal-close').addEventListener('click', closeModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
    global.document.body.appendChild(backdrop);
    return backdrop;
  }

  function confirmModal(message, onConfirm, title) {
    openModal({
      title: title || 'Xác nhận thao tác',
      bodyHtml: '<p class="text-sm">' + escapeHtml(message) + '</p>',
      actions: [
        { label: 'Hủy bỏ', className: 'btn-secondary', onClick: function (close) { close(); } },
        {
          label: 'Xác nhận',
          className: 'btn-crimson',
          onClick: function (close) {
            close();
            if (typeof onConfirm === 'function') onConfirm();
          }
        }
      ]
    });
  }

  function statusBadge(status) {
    const meta = STATUS_META[status] || { label: status || 'Không rõ', cls: 'badge-archived' };
    return '<span class="badge ' + meta.cls + '">' + escapeHtml(meta.label) + '</span>';
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  function formatDateTime(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function renderSkeleton(lines) {
    const count = lines || 3;
    let html = '<div class="card"><div class="card-body"><div class="skeleton skeleton-title"></div>';
    for (let i = 0; i < count; i++) {
      html += '<div class="skeleton skeleton-line" style="width:' + (95 - i * 8) + '%"></div>';
    }
    html += '</div></div>';
    return html;
  }

  function renderEmptyState(options) {
    const o = options || {};
    return (
      '<div class="state-box">' +
      '  <div class="state-icon">' + iconSvg('book') + '</div>' +
      '  <h3 class="state-title">' + escapeHtml(o.title || 'Chưa có dữ liệu hiển thị') + '</h3>' +
      '  <p class="state-desc">' + escapeHtml(o.description || 'Hiện chưa có bản ghi nào khớp với điều kiện lọc.') + '</p>' +
      (o.ctaLabel
        ? '<button type="button" class="btn btn-primary" data-state-cta="1">' + escapeHtml(o.ctaLabel) + '</button>'
        : '') +
      '</div>'
    );
  }

  function renderErrorState(options) {
    const o = options || {};
    return (
      '<div class="state-box is-error" role="alert">' +
      '  <div class="state-icon">!</div>' +
      '  <h3 class="state-title">' + escapeHtml(o.title || 'Không thể tải dữ liệu') + '</h3>' +
      '  <p class="state-desc">' + escapeHtml(o.description || 'Đã xảy ra sự cố khi kết nối kho dữ liệu. Vui lòng thử lại.') + '</p>' +
      '  <button type="button" class="btn btn-crimson" data-state-retry="1">' + escapeHtml(o.retryLabel || 'Thử lại') + '</button>' +
      '</div>'
    );
  }

  function initDemoBar() {
    if (global.document.getElementById('vf-demo-bar')) return;
    const base = getBasePath();
    const role = VanFlow.Auth.getRole();
    const simState = VanFlow.API.getSimState();

    const wrap = global.document.createElement('aside');
    wrap.id = 'vf-demo-bar';
    wrap.className = 'demo-bar-wrap';
    wrap.setAttribute('aria-label', 'Bảng điều khiển Demo kiểm thử');
    wrap.innerHTML =
      '<div class="demo-panel hidden" id="vf-demo-panel">' +
      '  <div class="demo-panel-header">' +
      '    <strong class="text-sm">Demo Control Bar</strong>' +
      '    <span class="badge badge-gold">' + escapeHtml(VanFlow.Auth.getRoleLabel(role)) + '</span>' +
      '  </div>' +
      '  <div class="text-xs text-muted mb-4" id="vf-demo-mode-label">Nguồn: ' + escapeHtml(VanFlow.API.getMode()) + '</div>' +
      '  <div class="form-group">' +
      '    <label class="form-label text-xs">Chuyển nhanh vai trò</label>' +
      '    <div class="demo-role-grid">' +
      '      <button type="button" class="btn btn-sm ' + (role === 'guest' ? 'btn-primary' : 'btn-outline') + '" data-demo-role="guest">Khách</button>' +
      '      <button type="button" class="btn btn-sm ' + (role === 'student' ? 'btn-primary' : 'btn-outline') + '" data-demo-role="student">Học sinh</button>' +
      '      <button type="button" class="btn btn-sm ' + (role === 'teacher' ? 'btn-primary' : 'btn-outline') + '" data-demo-role="teacher">Giáo viên</button>' +
      '      <button type="button" class="btn btn-sm ' + (role === 'admin' ? 'btn-primary' : 'btn-outline') + '" data-demo-role="admin">Admin</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="form-group">' +
      '    <label class="form-label text-xs" for="vf-demo-sim-select">Mô phỏng trạng thái</label>' +
      '    <select id="vf-demo-sim-select" class="form-select">' +
      '      <option value="normal"' + (simState === 'normal' ? ' selected' : '') + '>Bình thường</option>' +
      '      <option value="loading"' + (simState === 'loading' ? ' selected' : '') + '>Đang tải (Skeleton)</option>' +
      '      <option value="empty"' + (simState === 'empty' ? ' selected' : '') + '>Dữ liệu rỗng (Empty)</option>' +
      '      <option value="error"' + (simState === 'error' ? ' selected' : '') + '>Lỗi tải (Error)</option>' +
      '      <option value="ai_error"' + (simState === 'ai_error' ? ' selected' : '') + '>AI gặp lỗi (AI Fail)</option>' +
      '    </select>' +
      '  </div>' +
      '  <div class="row-between">' +
      '    <button type="button" class="btn btn-sm btn-crimson" id="vf-demo-reset">Reset dữ liệu gốc</button>' +
      '    <a class="btn btn-sm btn-ghost" href="' + base + 'pages/login.html">Trang Login</a>' +
      '  </div>' +
      '</div>' +
      '<button type="button" class="demo-fab" id="vf-demo-fab" aria-label="Mở bảng điều khiển Demo" aria-expanded="false">' +
      iconSvg('gear') +
      '</button>';

    global.document.body.appendChild(wrap);

    const fab = wrap.querySelector('#vf-demo-fab');
    const panel = wrap.querySelector('#vf-demo-panel');
    fab.addEventListener('click', function () {
      const hidden = panel.classList.toggle('hidden');
      fab.setAttribute('aria-expanded', String(!hidden));
      const modeEl = wrap.querySelector('#vf-demo-mode-label');
      if (modeEl) modeEl.textContent = 'Nguồn: ' + VanFlow.API.getMode();
    });

    wrap.querySelectorAll('[data-demo-role]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const nextRole = btn.getAttribute('data-demo-role');
        const res = await VanFlow.Auth.quickLogin(nextRole);
        if (res.ok) {
          global.location.href = VanFlow.Auth.getDashboardUrl(nextRole);
        } else {
          toast(res.message || 'Không thể chuyển vai trò.', 'error');
        }
      });
    });

    const simSelect = wrap.querySelector('#vf-demo-sim-select');
    simSelect.addEventListener('change', function () {
      VanFlow.API.setSimState(simSelect.value);
      toast('Đã đổi trạng thái mô phỏng — đang tải lại trang...', 'info');
      setTimeout(function () {
        global.location.reload();
      }, 350);
    });

    wrap.querySelector('#vf-demo-reset').addEventListener('click', function () {
      confirmModal('Khôi phục toàn bộ dữ liệu mẫu ban đầu từ seed-data.js và đặt trạng thái về Bình thường?', function () {
        VanFlow.API.resetData();
        toast('Đã khôi phục dữ liệu gốc thành công.', 'success');
        setTimeout(function () {
          global.location.reload();
        }, 450);
      });
    });
  }

  async function renderAppShell(options) {
    applySavedPreferences();
    const opts = options || {};
    if (opts.allowedRoles && !VanFlow.Auth.requireAuth(opts.allowedRoles)) {
      return false;
    }

    const base = getBasePath();
    const role = VanFlow.Auth.getRole();
    const user = VanFlow.Auth.getCurrentUser();
    const navConfig = getNavConfig(role, base);
    const prefs = getPrefs();

    let unreadCount = 0;
    if (user) {
      try {
        const notifs = await VanFlow.API.list('notifications', { ignoreSim: true });
        unreadCount = notifs.filter(function (n) {
          return n.userId === user.id && !n.read;
        }).length;
      } catch (e) {
        unreadCount = 0;
      }
    }

    const root = global.document.getElementById('app-root');
    if (!root) return true;

    const existingContent = root.innerHTML;
    const renderNavItems = function (items) {
      return items
        .map(function (item) {
          const activeClass = opts.activeNav === item.id ? ' is-active' : '';
          const badge =
            item.showCount && unreadCount > 0
              ? '<span class="nav-count" aria-label="' + unreadCount + ' thông báo chưa đọc">' + unreadCount + '</span>'
              : '';
          return (
            '<a class="nav-link' + activeClass + '" href="' + item.href + '">' +
            '  <span class="nav-link-main">' + iconSvg(item.icon) + '<span>' + escapeHtml(item.label) + '</span></span>' +
            badge +
            '</a>'
          );
        })
        .join('');
    };

    root.innerHTML =
      '<a href="#main-content" class="skip-link">Chuyển tới nội dung chính</a>' +
      '<div class="app-shell">' +
      '  <div class="sidebar-backdrop" id="vf-sidebar-backdrop"></div>' +
      '  <aside class="app-sidebar" id="vf-sidebar" aria-label="Điều hướng chính">' +
      '    <div class="sidebar-brand">' +
      '      <div class="brand-mark" aria-hidden="true">V</div>' +
      '      <div>' +
      '        <div class="brand-title">VănFlow</div>' +
      '        <span class="brand-subtitle">Ngữ văn THPT • CSE122</span>' +
      '      </div>' +
      '    </div>' +
      '    <nav class="sidebar-nav">' +
      '      <div class="nav-section-label">Không gian ' + escapeHtml(VanFlow.Auth.getRoleLabel(role)) + '</div>' +
             renderNavItems(navConfig.primary) +
      '      <div class="nav-section-label">Tiện ích chung</div>' +
             renderNavItems(navConfig.common) +
      '    </nav>' +
      '    <div class="sidebar-footer">' +
      '      <div class="user-mini-card">' +
      '        <div class="user-avatar">' + escapeHtml(user ? user.avatarText : 'KH') + '</div>' +
      '        <div class="user-mini-info">' +
      '          <div class="user-mini-name">' + escapeHtml(user ? user.fullName : 'Khách tham quan') + '</div>' +
      '          <div class="user-mini-role">' + escapeHtml(VanFlow.Auth.getRoleLabel(role)) + (user && user.className ? ' • ' + escapeHtml(user.className) : '') + '</div>' +
      '        </div>' +
      '      </div>' +
      (user
        ? '<button type="button" class="btn btn-outline btn-sm" style="width:100%" id="vf-logout-btn">Đăng xuất</button>'
        : '<a class="btn btn-primary btn-sm" style="width:100%" href="' + base + 'pages/login.html">Đăng nhập ngay</a>') +
      '    </div>' +
      '  </aside>' +
      '  <div class="app-workspace">' +
      '    <header class="app-topbar">' +
      '      <div class="topbar-left">' +
      '        <button type="button" class="btn-icon mobile-menu-btn" id="vf-mobile-menu-btn" aria-label="Mở menu điều hướng">' + iconSvg('menu') + '</button>' +
      '        <div class="topbar-heading">' +
      '          <div class="topbar-title">' + escapeHtml(opts.pageTitle || 'VănFlow') + '</div>' +
      (opts.subtitle ? '<div class="topbar-subtitle">' + escapeHtml(opts.subtitle) + '</div>' : '') +
      '        </div>' +
      '      </div>' +
      '      <div class="topbar-actions">' +
      '        <a class="btn-icon" href="' + base + 'pages/notifications.html" aria-label="Thông báo hệ thống">' +
                 iconSvg('bell') +
      (unreadCount > 0 ? '<span class="nav-count" style="position:absolute;top:-4px;right:-4px">' + unreadCount + '</span>' : '') +
      '        </a>' +
      '        <button type="button" class="btn-icon" id="vf-theme-toggle" aria-label="' +
                 (prefs.theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối') + '">' +
                 iconSvg(prefs.theme === 'dark' ? 'sun' : 'moon') +
      '        </button>' +
      '      </div>' +
      '    </header>' +
      '    <main class="app-main" id="main-content" tabindex="-1">' + existingContent + '</main>' +
      '    <footer class="app-footer">' +
      '      <span>VănFlow — Nguyên mẫu hỗ trợ giảng dạy & học tập Ngữ văn THPT (BTL-08 • CSE122)</span>' +
      '      <span>Modern Literary Editorial • Vanilla ES6+</span>' +
      '    </footer>' +
      '  </div>' +
      '</div>';

    const menuBtn = global.document.getElementById('vf-mobile-menu-btn');
    const sidebar = global.document.getElementById('vf-sidebar');
    const backdrop = global.document.getElementById('vf-sidebar-backdrop');
    const closeDrawer = function () {
      sidebar.classList.remove('is-open');
      backdrop.classList.remove('is-open');
    };
    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        sidebar.classList.toggle('is-open');
        backdrop.classList.toggle('is-open');
      });
    }
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    const themeBtn = global.document.getElementById('vf-theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const logoutBtn = global.document.getElementById('vf-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        VanFlow.Auth.logout(true);
      });
    }

    initDemoBar();
    return true;
  }

  VanFlow.UI = {
    getBasePath: getBasePath,
    escapeHtml: escapeHtml,
    getPrefs: getPrefs,
    savePrefs: savePrefs,
    applySavedPreferences: applySavedPreferences,
    toggleTheme: toggleTheme,
    renderAppShell: renderAppShell,
    initDemoBar: initDemoBar,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    confirmModal: confirmModal,
    statusBadge: statusBadge,
    formatDate: formatDate,
    formatDateTime: formatDateTime,
    renderSkeleton: renderSkeleton,
    renderEmptyState: renderEmptyState,
    renderErrorState: renderErrorState
  };

  applySavedPreferences();
})(window);
