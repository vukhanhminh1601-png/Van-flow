/**
 * VănFlow — Admin Genres & System Config Management (js/modules/admin-config.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  let genres = [];
  let configs = [];

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'admin-config',
      pageTitle: 'Thể loại văn học & Cấu hình hệ thống',
      subtitle: 'CRUD thể loại Ngữ văn, chủ đề chương trình và các tham số vận hành VănFlow',
      allowedRoles: ['admin']
    });
    if (!ok) return;

    await loadAll();
  }

  async function loadAll() {
    const root = doc.getElementById('admin-config-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);
    try {
      const res = await Promise.all([
        VanFlow.API.list('genres'),
        VanFlow.API.list('systemConfig')
      ]);
      genres = res[0];
      configs = res[1];
      renderConfig();
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', loadAll);
    }
  }

  function renderConfig() {
    const root = doc.getElementById('admin-config-root');
    const esc = VanFlow.UI.escapeHtml;
    const topics = configs.filter(function (c) { return c.category === 'curriculum_topic'; });
    const settings = configs.filter(function (c) { return c.category === 'platform_setting'; });

    root.innerHTML =
      '<section class="card">' +
      '  <div class="card-header">' +
      '    <h2 class="card-title">Danh mục thể loại văn học (' + genres.length + ')</h2>' +
      '    <button type="button" class="btn btn-primary btn-sm" id="ac-add-genre">+ Thêm thể loại</button>' +
      '  </div>' +
      '  <div class="table-wrap">' +
           (genres.length
             ? '<table class="data-table table-responsive-cards">' +
               '<thead><tr><th>Mã</th><th>Tên thể loại</th><th>Khối lớp</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>' +
               '<tbody>' +
               genres.map(function (g) {
                 return (
                   '<tr>' +
                   '  <td data-label="Mã"><code>' + esc(g.code) + '</code></td>' +
                   '  <td data-label="Tên"><strong>' + esc(g.name) + '</strong><div class="text-xs text-muted">' + esc(g.description) + '</div></td>' +
                   '  <td data-label="Khối lớp">' + esc(g.gradeLevel) + '</td>' +
                   '  <td data-label="Trạng thái">' + VanFlow.UI.statusBadge(g.status) + '</td>' +
                   '  <td data-label="Thao tác">' +
                   '    <div class="row-wrap">' +
                   '      <button type="button" class="btn btn-sm btn-secondary" data-edit-genre="' + g.id + '">Sửa</button>' +
                   (g.status === 'archived'
                     ? '<button type="button" class="btn btn-sm btn-primary" data-restore-genre="' + g.id + '">Khôi phục</button>'
                     : '<button type="button" class="btn btn-sm btn-ghost" data-archive-genre="' + g.id + '">Lưu trữ</button>') +
                   '    </div>' +
                   '  </td>' +
                   '</tr>'
                 );
               }).join('') +
               '</tbody></table>'
             : '<div class="card-body">' + VanFlow.UI.renderEmptyState({ title: 'Chưa có thể loại nào' }) + '</div>') +
      '  </div>' +
      '</section>' +
      '<div class="grid-2">' +
      '  <section class="card">' +
      '    <div class="card-header">' +
      '      <h2 class="card-title">Chủ đề chương trình THPT</h2>' +
      '      <button type="button" class="btn btn-outline btn-sm" id="ac-add-topic">+ Thêm chủ đề</button>' +
      '    </div>' +
      '    <div class="card-body stack-sm">' +
             topics.map(function (t) {
               return (
                 '<div class="row-between" style="padding:10px 0;border-bottom:1px solid var(--color-border)">' +
                 '  <div><strong>' + esc(t.title) + '</strong> <span class="badge badge-gold">' + esc(t.value) + '</span><div class="text-xs text-muted">' + esc(t.description) + '</div></div>' +
                 '  <button type="button" class="btn btn-sm btn-ghost" data-del-cfg="' + t.id + '">Xóa</button>' +
                 '</div>'
               );
             }).join('') +
      '    </div>' +
      '  </section>' +
      '  <section class="card">' +
      '    <div class="card-header"><h2 class="card-title">Cấu hình vận hành hệ thống</h2></div>' +
      '    <div class="card-body stack-md">' +
             settings.map(function (s) {
               const isBool = s.value === 'true' || s.value === 'false';
               return (
                 '<div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--color-border)">' +
                 '  <div style="flex:1"><strong>' + esc(s.title) + '</strong><div class="text-xs text-muted">' + esc(s.description) + '</div></div>' +
                 (isBool
                   ? '<label class="toggle-switch"><input type="checkbox" data-toggle-cfg="' + s.id + '"' + (s.value === 'true' ? ' checked' : '') + '><span class="toggle-slider"></span></label>'
                   : '<div class="row-wrap" style="flex-wrap:nowrap"><input type="number" class="form-control" style="width:90px" value="' + esc(s.value) + '" data-num-cfg="' + s.id + '"><button type="button" class="btn btn-sm btn-secondary" data-save-num="' + s.id + '">Lưu</button></div>') +
                 '</div>'
               );
             }).join('') +
      '    </div>' +
      '  </section>' +
      '</div>';

    bindEvents();
  }

  function bindEvents() {
    doc.getElementById('ac-add-genre').addEventListener('click', function () { openGenreModal(null); });
    doc.querySelectorAll('[data-edit-genre]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const g = genres.find(function (item) { return item.id === btn.getAttribute('data-edit-genre'); });
        if (g) openGenreModal(g);
      });
    });
    doc.querySelectorAll('[data-archive-genre]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        await VanFlow.API.softDelete('genres', btn.getAttribute('data-archive-genre'));
        VanFlow.UI.toast('Đã lưu trữ thể loại.', 'info');
        loadAll();
      });
    });
    doc.querySelectorAll('[data-restore-genre]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        await VanFlow.API.restore('genres', btn.getAttribute('data-restore-genre'), 'active');
        VanFlow.UI.toast('Đã khôi phục thể loại.', 'success');
        loadAll();
      });
    });

    doc.getElementById('ac-add-topic').addEventListener('click', openTopicModal);
    doc.querySelectorAll('[data-del-cfg]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-del-cfg');
        VanFlow.UI.confirmModal('Xóa chủ đề chương trình này?', async function () {
          await VanFlow.API.remove('systemConfig', id);
          VanFlow.UI.toast('Đã xóa chủ đề.', 'success');
          loadAll();
        });
      });
    });

    doc.querySelectorAll('[data-toggle-cfg]').forEach(function (chk) {
      chk.addEventListener('change', async function () {
        await VanFlow.API.update('systemConfig', chk.getAttribute('data-toggle-cfg'), {
          value: chk.checked ? 'true' : 'false'
        });
        VanFlow.UI.toast('Đã cập nhật cấu hình hệ thống.', 'success');
      });
    });

    doc.querySelectorAll('[data-save-num]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const id = btn.getAttribute('data-save-num');
        const inp = doc.querySelector('[data-num-cfg="' + id + '"]');
        const val = Number(inp.value);
        if (Number.isNaN(val) || val < 50 || val > 2000) {
          VanFlow.UI.toast('Giá trị số từ tối thiểu phải từ 50 đến 2000.', 'error');
          return;
        }
        await VanFlow.API.update('systemConfig', id, { value: String(val) });
        VanFlow.UI.toast('Đã lưu cấu hình mặc định.', 'success');
      });
    });
  }

  function openGenreModal(existing) {
    const isEdit = Boolean(existing);
    const esc = VanFlow.UI.escapeHtml;
    const bodyHtml =
      '<form id="ac-genre-form" class="stack-sm" novalidate>' +
      '  <div class="grid-2">' +
      '    <div class="form-group"><label class="form-label">Mã thể loại <span class="required-mark">*</span></label>' +
      '      <input type="text" name="code" class="form-control" value="' + esc(isEdit ? existing.code : '') + '" required><div class="form-error"></div></div>' +
      '    <div class="form-group"><label class="form-label">Khối lớp</label>' +
      '      <input type="text" name="gradeLevel" class="form-control" value="' + esc(isEdit ? existing.gradeLevel : 'Lớp 12') + '"></div>' +
      '  </div>' +
      '  <div class="form-group"><label class="form-label">Tên thể loại <span class="required-mark">*</span></label>' +
      '    <input type="text" name="name" class="form-control" value="' + esc(isEdit ? existing.name : '') + '" required><div class="form-error"></div></div>' +
      '  <div class="form-group"><label class="form-label">Mô tả <span class="required-mark">*</span></label>' +
      '    <textarea name="description" class="form-textarea" rows="3" required>' + esc(isEdit ? existing.description : '') + '</textarea><div class="form-error"></div></div>' +
      '</form>';

    VanFlow.UI.openModal({
      title: isEdit ? 'Cập nhật thể loại' : 'Thêm thể loại mới',
      bodyHtml: bodyHtml,
      actions: [
        { label: 'Hủy', className: 'btn-secondary' },
        {
          label: 'Lưu thể loại',
          className: 'btn-primary',
          onClick: async function (close) {
            const form = doc.getElementById('ac-genre-form');
            const rules = {
              code: { required: true, minLength: 2 },
              name: { required: true, minLength: 3 },
              description: { required: true, minLength: 10 }
            };
            if (!VanFlow.Validator.validateForm(form, rules).valid) return;
            const payload = {
              code: form.code.value.trim().toUpperCase(),
              name: form.name.value.trim(),
              gradeLevel: form.gradeLevel.value.trim() || 'Lớp 12',
              description: form.description.value.trim()
            };
            if (isEdit) await VanFlow.API.update('genres', existing.id, payload);
            else await VanFlow.API.create('genres', Object.assign({ workCount: 0, status: 'active' }, payload));
            VanFlow.UI.toast('Đã lưu thể loại văn học.', 'success');
            close();
            loadAll();
          }
        }
      ]
    });
  }

  function openTopicModal() {
    const bodyHtml =
      '<form id="ac-topic-form" class="stack-sm" novalidate>' +
      '  <div class="form-group"><label class="form-label">Tên chủ đề chương trình <span class="required-mark">*</span></label>' +
      '    <input type="text" name="title" class="form-control" placeholder="vd: Văn học dân gian Việt Nam" required><div class="form-error"></div></div>' +
      '  <div class="form-group"><label class="form-label">Khối lớp / Học kỳ <span class="required-mark">*</span></label>' +
      '    <input type="text" name="value" class="form-control" placeholder="vd: Lớp 10 - Học kỳ I" required><div class="form-error"></div></div>' +
      '  <div class="form-group"><label class="form-label">Mô tả trọng tâm <span class="required-mark">*</span></label>' +
      '    <textarea name="description" class="form-textarea" rows="2" required></textarea><div class="form-error"></div></div>' +
      '</form>';

    VanFlow.UI.openModal({
      title: 'Thêm chủ đề chương trình',
      bodyHtml: bodyHtml,
      actions: [
        { label: 'Hủy', className: 'btn-secondary' },
        {
          label: 'Thêm chủ đề',
          className: 'btn-primary',
          onClick: async function (close) {
            const form = doc.getElementById('ac-topic-form');
            const rules = {
              title: { required: true, minLength: 4 },
              value: { required: true, minLength: 3 },
              description: { required: true, minLength: 8 }
            };
            if (!VanFlow.Validator.validateForm(form, rules).valid) return;
            await VanFlow.API.create('systemConfig', {
              category: 'curriculum_topic',
              key: 'topic_' + Date.now(),
              title: form.title.value.trim(),
              value: form.value.value.trim(),
              description: form.description.value.trim(),
              status: 'active'
            });
            VanFlow.UI.toast('Đã thêm chủ đề chương trình.', 'success');
            close();
            loadAll();
          }
        }
      ]
    });
  }

  init();
})(window);
