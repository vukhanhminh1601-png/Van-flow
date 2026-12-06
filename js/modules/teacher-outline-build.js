/**
 * VănFlow — Teacher Template Outline Builder (js/modules/teacher-outline-build.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  let works = [];
  let outlines = [];
  let filterWorkId = 'all';

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'teacher-outline-build',
      pageTitle: 'Khung đề & Dàn ý gợi ý mẫu',
      subtitle: 'Biên soạn cấu trúc Mở – Thân – Kết mẫu để học sinh kế thừa khi lập dàn ý',
      allowedRoles: ['teacher']
    });
    if (!ok) return;

    await loadAll();
  }

  async function loadAll() {
    const root = doc.getElementById('teacher-outline-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);
    try {
      const res = await Promise.all([
        VanFlow.API.list('works'),
        VanFlow.API.list('outlines')
      ]);
      works = res[0];
      outlines = res[1].filter(function (o) { return o.isTemplate; });
      renderList();
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', loadAll);
    }
  }

  function renderList() {
    const root = doc.getElementById('teacher-outline-root');
    const esc = VanFlow.UI.escapeHtml;
    const workMap = {};
    works.forEach(function (w) { workMap[w.id] = w.title; });

    const filtered = outlines.filter(function (o) {
      return filterWorkId === 'all' || o.workId === filterWorkId;
    });

    root.innerHTML =
      '<section class="card">' +
      '  <div class="card-header">' +
      '    <div class="row-wrap">' +
      '      <h2 class="card-title">Thư viện khung dàn ý mẫu (' + filtered.length + ')</h2>' +
      '      <select id="tob-work-filter" class="form-select" style="width:auto">' +
      '        <option value="all">Tất cả tác phẩm</option>' +
               works.map(function (w) {
                 return '<option value="' + w.id + '"' + (w.id === filterWorkId ? ' selected' : '') + '>' + esc(w.title) + '</option>';
               }).join('') +
      '      </select>' +
      '    </div>' +
      '    <button type="button" class="btn btn-primary btn-sm" id="tob-add-btn">+ Tạo khung dàn ý mẫu</button>' +
      '  </div>' +
      '  <div class="card-body">' +
           (filtered.length
             ? '<div class="grid-2">' + filtered.map(function (o) {
                 return (
                   '<article class="outline-point-card stack-sm">' +
                   '  <div class="row-between">' +
                   '    <span class="badge badge-gold">' + esc(workMap[o.workId] || 'Tác phẩm') + '</span>' +
                        VanFlow.UI.statusBadge(o.status) +
                   '  </div>' +
                   '  <h3 style="font-size:1.15rem">' + esc(o.title) + '</h3>' +
                   '  <p class="text-xs text-muted" style="margin:0">' + esc(o.intro) + '</p>' +
                   '  <div class="text-xs"><strong>Số luận điểm:</strong> ' + (o.points ? o.points.length : 0) + ' luận điểm trọng tâm</div>' +
                   '  <div class="row-wrap">' +
                   '    <button type="button" class="btn btn-sm btn-secondary" data-edit-ol="' + o.id + '">Chỉnh sửa</button>' +
                   '    <button type="button" class="btn btn-sm btn-ghost" data-del-ol="' + o.id + '">Xóa</button>' +
                   '  </div>' +
                   '</article>'
                 );
               }).join('') + '</div>'
             : VanFlow.UI.renderEmptyState({
                 title: 'Chưa có khung dàn ý mẫu',
                 description: 'Nhấn "+ Tạo khung dàn ý mẫu" để biên soạn cho tác phẩm.'
               })) +
      '  </div>' +
      '</section>';

    doc.getElementById('tob-work-filter').addEventListener('change', function (e) {
      filterWorkId = e.target.value;
      renderList();
    });
    doc.getElementById('tob-add-btn').addEventListener('click', function () {
      openOutlineModal(null);
    });
    doc.querySelectorAll('[data-edit-ol]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const found = outlines.find(function (o) { return o.id === btn.getAttribute('data-edit-ol'); });
        if (found) openOutlineModal(found);
      });
    });
    doc.querySelectorAll('[data-del-ol]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-del-ol');
        VanFlow.UI.confirmModal('Xóa khung dàn ý mẫu này?', async function () {
          await VanFlow.API.remove('outlines', id);
          VanFlow.UI.toast('Đã xóa khung dàn ý mẫu.', 'success');
          loadAll();
        });
      });
    });
  }

  function openOutlineModal(existing) {
    const isEdit = Boolean(existing);
    const esc = VanFlow.UI.escapeHtml;
    const pointsText = isEdit
      ? (existing.points || []).map(function (p) { return p.title + ' | ' + (p.evidences || []).join('; '); }).join('\n')
      : 'Luận điểm 1: Đặt vấn đề trọng tâm | Dẫn chứng 1; Dẫn chứng 2\nLuận điểm 2: Phân tích chiều sâu | Dẫn chứng 3';

    const bodyHtml =
      '<form id="tob-modal-form" class="stack-sm" novalidate>' +
      '  <div class="form-group"><label class="form-label">Tác phẩm</label>' +
      '    <select name="workId" class="form-select">' +
             works.map(function (w) {
               return '<option value="' + w.id + '"' + (isEdit && existing.workId === w.id ? ' selected' : '') + '>' + esc(w.title) + '</option>';
             }).join('') +
      '    </select></div>' +
      '  <div class="form-group"><label class="form-label">Tiêu đề khung dàn ý <span class="required-mark">*</span></label>' +
      '    <input type="text" name="title" class="form-control" value="' + esc(isEdit ? existing.title : '') + '" required><div class="form-error"></div></div>' +
      '  <div class="form-group"><label class="form-label">Gợi ý Mở bài <span class="required-mark">*</span></label>' +
      '    <textarea name="intro" class="form-textarea" rows="2" required>' + esc(isEdit ? existing.intro : '') + '</textarea><div class="form-error"></div></div>' +
      '  <div class="form-group"><label class="form-label">Các luận điểm (Mỗi dòng: Tiêu đề | Dẫn chứng 1; Dẫn chứng 2)</label>' +
      '    <textarea name="pointsRaw" class="form-textarea" rows="4">' + esc(pointsText) + '</textarea></div>' +
      '  <div class="form-group"><label class="form-label">Nghệ thuật</label>' +
      '    <textarea name="artSection" class="form-textarea" rows="2">' + esc(isEdit ? existing.artSection : '') + '</textarea></div>' +
      '  <div class="form-group"><label class="form-label">Kết bài <span class="required-mark">*</span></label>' +
      '    <textarea name="conclusion" class="form-textarea" rows="2" required>' + esc(isEdit ? existing.conclusion : '') + '</textarea><div class="form-error"></div></div>' +
      '</form>';

    VanFlow.UI.openModal({
      title: isEdit ? 'Cập nhật khung dàn ý mẫu' : 'Tạo khung dàn ý mẫu mới',
      bodyHtml: bodyHtml,
      actions: [
        { label: 'Hủy', className: 'btn-secondary' },
        {
          label: 'Lưu khung dàn ý',
          className: 'btn-primary',
          onClick: async function (close) {
            const form = doc.getElementById('tob-modal-form');
            const rules = {
              title: { required: true, minLength: 5 },
              intro: { required: true, minLength: 10 },
              conclusion: { required: true, minLength: 10 }
            };
            if (!VanFlow.Validator.validateForm(form, rules).valid) return;

            const points = form.pointsRaw.value.split('\n')
              .map(function (line) { return line.trim(); })
              .filter(Boolean)
              .map(function (line, i) {
                const parts = line.split('|');
                const pTitle = (parts[0] || '').trim();
                const evs = (parts[1] || '').split(';').map(function (s) { return s.trim(); }).filter(Boolean);
                return { id: 'pt-' + Date.now() + '-' + i, title: pTitle, evidences: evs.length ? evs : ['Bổ sung dẫn chứng từ tác phẩm'] };
              });

            const user = VanFlow.Auth.getCurrentUser();
            const payload = {
              workId: form.workId.value,
              title: form.title.value.trim(),
              authorId: user.id,
              isTemplate: true,
              intro: form.intro.value.trim(),
              points: points,
              artSection: form.artSection.value.trim(),
              conclusion: form.conclusion.value.trim(),
              status: 'published'
            };

            if (isEdit) await VanFlow.API.update('outlines', existing.id, payload);
            else await VanFlow.API.create('outlines', payload);

            VanFlow.UI.toast('Đã lưu khung dàn ý mẫu.', 'success');
            close();
            loadAll();
          }
        }
      ]
    });
  }

  init();
})(window);
