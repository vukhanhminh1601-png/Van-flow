/**
 * VănFlow — Authentication & Role-Based Guard (js/auth.js)
 * Hỗ trợ 4 vai trò: guest, student, teacher, admin.
 */
(function (global) {
  'use strict';

  const VanFlow = (global.VanFlow = global.VanFlow || {});
  const SESSION_KEY = 'vanflow_session_v1';

  const ROLE_LABELS = {
    guest: 'Khách',
    student: 'Học sinh',
    teacher: 'Giáo viên',
    admin: 'Quản trị viên'
  };

  const DEMO_EMAILS = {
    student: 'hs.minhanh@vanflow.edu.vn',
    teacher: 'gv.lananh@vanflow.edu.vn',
    admin: 'admin@vanflow.edu.vn'
  };

  function getBasePath() {
    const path = (global.location && (global.location.pathname || global.location.href)) || '';
    return /\/pages\//i.test(path) ? '../' : '';
  }

  function readSession() {
    try {
      const raw = global.localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(user) {
    if (!user) {
      global.localStorage.removeItem(SESSION_KEY);
      return null;
    }
    const safeUser = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      className: user.className || '',
      school: user.school || '',
      bio: user.bio || '',
      avatarText: user.avatarText || (user.fullName ? user.fullName.slice(0, 2).toUpperCase() : 'VF'),
      status: user.status || 'active'
    };
    global.localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    return safeUser;
  }

  const Auth = {
    ROLE_LABELS: ROLE_LABELS,

    getCurrentUser: function () {
      return readSession();
    },

    getRole: function () {
      const user = readSession();
      return user && user.role ? user.role : 'guest';
    },

    getRoleLabel: function (role) {
      return ROLE_LABELS[role || Auth.getRole()] || 'Khách';
    },

    getDashboardUrl: function (role) {
      const base = getBasePath();
      const r = role || Auth.getRole();
      if (r === 'student') return base + 'pages/student-dashboard.html';
      if (r === 'teacher') return base + 'pages/teacher-dashboard.html';
      if (r === 'admin') return base + 'pages/admin-dashboard.html';
      return base + 'index.html';
    },

    login: async function (email, password) {
      const users = await VanFlow.API.list('users', { ignoreSim: true });
      const normalized = String(email || '').trim().toLowerCase();
      const found = users.find(function (u) {
        return String(u.email || '').toLowerCase() === normalized && u.password === password;
      });
      if (!found) {
        return { ok: false, message: 'Email hoặc mật khẩu chưa chính xác.' };
      }
      if (found.status === 'disabled') {
        return {
          ok: false,
          message: 'Tài khoản này đang bị tạm khóa (disabled). Vui lòng liên hệ Quản trị viên.'
        };
      }
      return { ok: true, user: saveSession(found) };
    },

    quickLogin: async function (role) {
      if (role === 'guest') {
        Auth.logout(false);
        return { ok: true, user: null, role: 'guest' };
      }
      const targetEmail = DEMO_EMAILS[role];
      const users = await VanFlow.API.list('users', { ignoreSim: true });
      const found = users.find(function (u) {
        return u.email === targetEmail || (u.role === role && u.status === 'active');
      });
      if (!found) {
        return { ok: false, message: 'Không tìm thấy tài khoản demo cho vai trò ' + role };
      }
      return { ok: true, user: saveSession(found), role: found.role };
    },

    logout: function (redirectToLogin) {
      global.localStorage.removeItem(SESSION_KEY);
      if (redirectToLogin) {
        global.location.href = getBasePath() + 'pages/login.html';
      }
    },

    refreshSession: async function () {
      const current = readSession();
      if (!current) return null;
      const fresh = await VanFlow.API.getById('users', current.id, { ignoreSim: true });
      if (!fresh || fresh.status === 'disabled') {
        Auth.logout(false);
        return null;
      }
      return saveSession(fresh);
    },

    requireAuth: function (allowedRoles) {
      const role = Auth.getRole();
      if (!Array.isArray(allowedRoles) || allowedRoles.length === 0) {
        return true;
      }
      if (allowedRoles.indexOf(role) !== -1) {
        return true;
      }
      const base = getBasePath();
      const requiredText = allowedRoles.map(function (r) { return Auth.getRoleLabel(r); }).join(', ');
      const target =
        base +
        'pages/403.html?current=' +
        encodeURIComponent(role) +
        '&required=' +
        encodeURIComponent(requiredText);
      global.location.replace(target);
      return false;
    }
  };

  VanFlow.Auth = Auth;
})(window);
