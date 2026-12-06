/**
 * VănFlow — Admin User Management (CRUD + Soft Disable/Restore) (js/modules/admin-user-management.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  let users = [];
  let roleFilter = 'all';
  let statusFilter = 'all';
  let searchQuery = '';

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'admin-user-management',
      pageTitle: 'Quản lý tài khoản & Phân quyền',
      subtitle: 'Tạo, cập nhật vai trò/lớp học, vô hiệu hóa mềm (disabled) và khôi phục tài khoản',
      allowedRoles: ['admin']
    });
    if (!ok) return;

    await loadUsers();
  }

  async function loadUsers() {
    const root = doc.getElementById('admin-users-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);
    try {
      users = await VanFlow.API.list('users');
      renderTable();
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', loadUsers);
    }
  }

  function renderTable() {
    const root = doc.getElementById('admin-users-root');
    const esc = VanFlow.UI.escapeHtml;
    const me = VanFlow.Auth.getCurrentUser();

    const filtered = users.filter(function (u) {
      if (roleFilter !== 'all' && u.role !== roleFilter) return false;
      if (statusFilter !== 'all' && u.status !== statusFilter) return false;
      if (searchQuery) {
        const hay = (u.fullName + ' ' + u.email + ' ' + (u.className || '')).toLowerCase();
        if (hay.indexOf(searchQuery.toLowerCase()) === -1) return false;
      }
      return true;
    });

    root.innerHTML =
      '<section class="card">' +
      '  <div class="card-header">' +
      '    <div class="row-wrap">' +
      '      <h2 class="card-title">Danh sách tài khoản (' + filtered.length + ')</h2>' +
      '      <input type="search" id="au-search" class="form-control" style="width:210px" placeholder="Tìm tên, email, lớp..." value="' + esc(searchQuery) + '">' +
      '      <select id="au-role" class="form-select" style="width:auto">' +
      '        <option value="all"' + (roleFilter === 'all' ? ' selected' : '') + '>Tất cả vai trò</option>' +
      '        <option value="student"' + (roleFilter === 'student' ? ' selected' : '') + '>Học sinh</option>' +
      '        <option value="teacher"' + (roleFilter === 'teacher' ? ' selected' : '') + '>Giáo viên</option>' +
      '        <option value="admin"' + (roleFilter === 'admin' ? ' selected' : '') + '>Quản trị viên</option>' +
      '      </select>' +
      '      <select id="au-status" class="form-select" style="width:auto">' +
      '        <option value="all"' + (statusFilter === 'all' ? ' selected' : '') + '>Tất cả trạng thái</option>' +
      '        <option value="active"' + (statusFilter === 'active' ? ' selected' : '') + '>Đang hoạt động</option>' +
      '        <option value="disabled"' + (statusFilter === 'disabled' ? ' selected' : '') + '>Đã vô hiệu hóa</option>' +
      '      </select>' +
      '    </div>' +
      '    <button type="button" class="btn btn-primary btn-sm" id="au-add-btn">+ Thêm tài khoản</button>' +
      '  </div>' +
      '  <div class="table-wrap">' +
           (filtered.length
             ? '<table class="data-table table-responsive-cards">' +
               '<thead><tr><th>Họ tên</th><th>Email</th><th>Vai trò</th><th>Lớp / Đơn vị</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>' +
               '<tbody>' +
               filtered.map(function (u) {
                 const isSelf = me && me.id === u.id;
                 return (
                   '<tr>' +
                   '  <td data-label="Họ tên"><strong>' + esc(u.fullName) + '</strong>' + (isSelf ? ' <span class="badge badge-gold">Bạn</span>' : '') + '</td>' +
                   '  <td data-label="Email">' + esc(u.email) + '</td>' +
                   '  <td data-label="Vai trò">' + esc(VanFlow.Auth.getRoleLabel(u.role)) + '</td>' +
                   '  <td data-label="Lớp">' + esc(u.className || '—') + '</td>' +
                   '  <td data-label="Trạng thái">' + VanFlow.UI.statusBadge(u.status) + '</td>' +
                   '  <td data-label="Thao tác">' +
                   '    <div class="row-wrap">' +
                   '      <button type="button" class="btn btn-sm btn-secondary" data-edit-user="' + u.id + '">Sửa</button>' +
                   (u.status === 'disabled'
                     ? '<button type="button" class="btn btn-sm btn-primary" data-restore-user="' + u.id + '">Khôi phục</button>'
                     : '<button type="button" class="btn btn-sm btn-ghost" data-disable-user="' + u.id + '"' + (isSelf ? ' disabled' : '') + '>Vô hiệu hóa</button>') +
                   '    </div>' +
                   '  </td>' +
                   '</tr>'
                 );
               }).join('') +
               '</tbody></table>'
             : '<div class="card-body">' + VanFlow.UI.renderEmptyState({
                 title: 'Không có tài khoản phù hợp',
                 description: 'Thay đổi bộ lọc hoặc tạo tài khoản mới.'
               }) + '</div>') +
      '  </div>' +
      '</section>';

    doc.getElementById('au-search').addEventListener('input', function (e) { searchQuery = e.target.value; renderTable(); });
    doc.getElementById('au-role').addEventListener('change', function (e) { roleFilter = e.target.value; renderTable(); });
    doc.getElementById('au-status').addEventListener('change', function (e) { statusFilter = e.target.value; renderTable(); });
    doc.getElementById('au-add-btn').addEventListener('click', function () { openUserModal(null); });

    doc.querySelectorAll('[data-edit-user]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const u = users.find(function (item) { return item.id === btn.getAttribute('data-edit-user'); });
        if (u) openUserModal(u);
      });
    });

    doc.querySelectorAll('[data-disable-user]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-disable-user');
        VanFlow.UI.confirmModal('Vô hiệu hóa tài khoản này (trạng thái disabled)? Người dùng sẽ không thể đăng nhập.', async function () {
          await VanFlow.API.softDelete('users', id);
          VanFlow.UI.toast('Đã vô hiệu hóa tài khoản.', 'info');
          loadUsers();
        });
      });
    });

    doc.querySelectorAll('[data-restore-user]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        await VanFlow.API.restore('users', btn.getAttribute('data-restore-user'), 'active');
        VanFlow.UI.toast('Đã khôi phục tài khoản về Đang hoạt động.', 'success');
        loadUsers();
      });
    });
  }

  function openUserModal(existing) {
    const isEdit = Boolean(existing);
    const esc = VanFlow.UI.escapeHtml;
    const bodyHtml =
      '<form id="au-modal-form" class="stack-sm" novalidate>' +
      '  <div class="form-group"><label class="form-label">Họ và tên <span class="required-mark">*</span></label>' +
      '    <input type="text" name="fullName" class="form-control" value="' + esc(isEdit ? existing.fullName : '') + '" required><div class="form-error"></div></div>' +
      '  <div class="form-group"><label class="form-label">Email <span class="required-mark">*</span></label>' +
      '    <input type="email" name="email" class="form-control" value="' + esc(isEdit ? existing.email : '') + '" required><div class="form-error"></div></div>' +
      '  <div class="grid-2">' +
      '    <div class="form-group"><label class="form-label">Vai trò</label>' +
      '      <select name="role" class="form-select">' +
      '        <option value="student"' + (isEdit && existing.role === 'student' ? ' selected' : '') + '>Học sinh</option>' +
      '        <option value="teacher"' + (isEdit && existing.role === 'teacher' ? ' selected' : '') + '>Giáo viên</option>' +
      '        <option value="admin"' + (isEdit && existing.role === 'admin' ? ' selected' : '') + '>Quản trị viên</option>' +
      '      </select></div>' +
      '    <div class="form-group"><label class="form-label">Lớp / Đơn vị</label>' +
      '      <input type="text" name="className" class="form-control" value="' + esc(isEdit ? existing.className : '12A1') + '"></div>' +
      '  </div>' +
      (isEdit
        ? ''
        : '<div class="form-group"><label class="form-label">Mật khẩu khởi tạo <span class="required-mark">*</span></label>' +
          '  <input type="password" name="password" class="form-control" value="Student@123" required><div class="form-error"></div></div>') +
      '</form>';

    VanFlow.UI.openModal({
      title: isEdit ? 'Chỉnh sửa tài khoản' : 'Tạo tài khoản mới',
      bodyHtml: bodyHtml,
      actions: [
        { label: 'Hủy', className: 'btn-secondary' },
        {
          label: isEdit ? 'Lưu thay đổi' : 'Tạo tài khoản',
          className: 'btn-primary',
          onClick: async function (close) {
            const form = doc.getElementById('au-modal-form');
            const rules = {
              fullName: { required: true, minLength: 2 },
              email: {
                required: true,
                email: true,
                custom: function (val) {
                  const norm = val.toLowerCase();
                  const dup = users.some(function (u) {
                    return String(u.email || '').toLowerCase() === norm && (!isEdit || u.id !== existing.id);
                  });
                  return dup ? 'Email này đã được sử dụng.' : '';
                }
              }
            };
            if (!isEdit) rules.password = { required: true, minLength: 6 };
            if (!VanFlow.Validator.validateForm(form, rules).valid) return;

            const fullName = form.fullName.value.trim();
            const parts = fullName.split(/\s+/);
            const avatarText = parts.length >= 2
              ? (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase()
              : fullName.slice(0, 2).toUpperCase();

            const payload = {
              fullName: fullName,
              email: form.email.value.trim().toLowerCase(),
              role: form.role.value,
              className: form.className.value.trim(),
              avatarText: avatarText
            };

            if (isEdit) {
              await VanFlow.API.update('users', existing.id, payload);
              VanFlow.UI.toast('Đã cập nhật tài khoản.', 'success');
            } else {
              await VanFlow.API.create('users', Object.assign({
                password: form.password.value,
                school: 'THPT Chu Văn An',
                bio: 'Tài khoản do Quản trị viên khởi tạo.',
                status: 'active'
              }, payload));
              VanFlow.UI.toast('Đã tạo tài khoản mới.', 'success');
            }
            close();
            loadUsers();
          }
        }
      ]
    });
  }

  init();
})(window);
