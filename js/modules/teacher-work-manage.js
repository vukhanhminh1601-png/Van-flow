/**
 * VănFlow — Teacher Work Management & SVG Node/Edge Builder (js/modules/teacher-work-manage.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  let works = [];
  let genres = [];
  let nodes = [];
  let selectedWorkId = '';
  let filterStatus = 'all';
  let searchQuery = '';

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'teacher-work-manage',
      pageTitle: 'Quản lý tác phẩm & Dựng bản đồ SVG',
      subtitle: 'CRUD tác phẩm văn học, xóa mềm/khôi phục và thiết kế node/quan hệ trên sơ đồ SVG',
      allowedRoles: ['teacher']
    });
    if (!ok) return;

    await loadAll();
  }

  async function loadAll() {
    const root = doc.getElementById('teacher-work-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);

    try {
      const res = await Promise.all([
        VanFlow.API.list('works'),
        VanFlow.API.list('genres', { ignoreSim: true }),
        VanFlow.API.list('workNodes')
      ]);
      works = res[0];
      genres = res[1];
      nodes = res[2];

      if (!selectedWorkId || !works.some(function (w) { return w.id === selectedWorkId; })) {
        selectedWorkId = works.length ? works[0].id : '';
      }

      renderPage();
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', loadAll);
    }
  }

  function renderPage() {
    const root = doc.getElementById('teacher-work-root');
    const esc = VanFlow.UI.escapeHtml;
    const genreMap = {};
    genres.forEach(function (g) { genreMap[g.id] = g.name; });

    const filteredWorks = works.filter(function (w) {
      if (filterStatus !== 'all' && w.status !== filterStatus) return false;
      if (searchQuery) {
        const hay = (w.title + ' ' + w.author).toLowerCase();
        if (hay.indexOf(searchQuery.toLowerCase()) === -1) return false;
      }
      return true;
    });

    const activeWork = works.find(function (w) { return w.id === selectedWorkId; }) || works[0] || null;
    const workNodes = activeWork ? nodes.filter(function (n) { return n.workId === activeWork.id; }) : [];

    root.innerHTML =
      '<section class="card">' +
      '  <div class="card-header">' +
      '    <div class="row-wrap">' +
      '      <h2 class="card-title">Danh sách tác phẩm (' + filteredWorks.length + ')</h2>' +
      '      <input type="search" id="twm-search" class="form-control" style="width:210px" placeholder="Tìm tên tác phẩm, tác giả..." value="' + esc(searchQuery) + '">' +
      '      <select id="twm-status" class="form-select" style="width:auto">' +
      '        <option value="all"' + (filterStatus === 'all' ? ' selected' : '') + '>Tất cả trạng thái</option>' +
      '        <option value="published"' + (filterStatus === 'published' ? ' selected' : '') + '>Đã xuất bản</option>' +
      '        <option value="draft"' + (filterStatus === 'draft' ? ' selected' : '') + '>Bản nháp</option>' +
      '        <option value="archived"' + (filterStatus === 'archived' ? ' selected' : '') + '>Đã lưu trữ (Archived)</option>' +
      '      </select>' +
      '    </div>' +
      '    <button type="button" class="btn btn-primary btn-sm" id="twm-add-work-btn">+ Thêm tác phẩm</button>' +
      '  </div>' +
      '  <div class="table-wrap">' +
           (filteredWorks.length
             ? '<table class="data-table table-responsive-cards">' +
               '<thead><tr><th>Tác phẩm</th><th>Tác giả</th><th>Thể loại</th><th>Số Node</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>' +
               '<tbody>' +
               filteredWorks.map(function (w) {
                 const nCount = nodes.filter(function (n) { return n.workId === w.id; }).length;
                 return (
                   '<tr>' +
                   '  <td data-label="Tác phẩm"><strong>' + esc(w.title) + '</strong><div class="text-xs text-muted">' + esc(w.grade) + ' • ' + w.year + '</div></td>' +
                   '  <td data-label="Tác giả">' + esc(w.author) + '</td>' +
                   '  <td data-label="Thể loại">' + esc(genreMap[w.genreId] || '—') + '</td>' +
                   '  <td data-label="Số Node">' + nCount + ' node</td>' +
                   '  <td data-label="Trạng thái">' + VanFlow.UI.statusBadge(w.status) + '</td>' +
                   '  <td data-label="Thao tác">' +
                   '    <div class="row-wrap">' +
                   '      <button type="button" class="btn btn-sm btn-outline" data-select-map="' + w.id + '">Dựng SVG</button>' +
                   '      <button type="button" class="btn btn-sm btn-secondary" data-edit-work="' + w.id + '">Sửa</button>' +
                   (w.status === 'archived'
                     ? '<button type="button" class="btn btn-sm btn-primary" data-restore-work="' + w.id + '">Khôi phục</button>'
                     : '<button type="button" class="btn btn-sm btn-ghost" data-archive-work="' + w.id + '">Lưu trữ</button>') +
                   '    </div>' +
                   '  </td>' +
                   '</tr>'
                 );
               }).join('') +
               '</tbody></table>'
             : '<div class="card-body">' + VanFlow.UI.renderEmptyState({
                 title: 'Chưa có tác phẩm nào khớp bộ lọc',
                 description: 'Thay đổi điều kiện tìm kiếm hoặc thêm tác phẩm mới.'
               }) + '</div>') +
      '  </div>' +
      '</section>' +
      (activeWork ? renderMapBuilderHtml(activeWork, workNodes) : '');

    bindWorkEvents(activeWork, workNodes);
  }

  function renderMapBuilderHtml(work, workNodes) {
    const esc = VanFlow.UI.escapeHtml;
    const nodeMap = {};
    workNodes.forEach(function (n) { nodeMap[n.id] = n; });

    return (
      '<section class="card" id="twm-builder-section">' +
      '  <div class="card-header">' +
      '    <div>' +
      '      <h2 class="card-title">Trình dựng Bản đồ Node &amp; Quan hệ: ' + esc(work.title) + '</h2>' +
      '      <div class="text-xs text-muted">Mẹo: Click trực tiếp vào vùng SVG bên trái để điền nhanh tọa độ (X, Y) khi thêm Node mới.</div>' +
      '    </div>' +
      '    <span class="badge badge-gold">' + workNodes.length + ' node • ' + (work.edges ? work.edges.length : 0) + ' quan hệ</span>' +
      '  </div>' +
      '  <div class="card-body split-view">' +
      '    <div class="stack-md">' +
      '      <div class="svg-stage">' +
      '        <svg id="twm-builder-svg" class="map-builder-canvas" viewBox="0 0 800 460" style="width:100%;height:380px" role="img" aria-label="Canvas dựng bản đồ tác phẩm"></svg>' +
      '      </div>' +
      '      <div class="stack-sm">' +
      '        <strong class="text-sm">Danh sách Node hiện có</strong>' +
               (workNodes.length
                 ? workNodes.map(function (n) {
                     return (
                       '<div class="row-between" style="padding:8px 10px;border:1px solid var(--color-border);border-radius:var(--radius-sm)">' +
                       '  <div class="text-sm"><strong>' + esc(n.label) + '</strong> <span class="badge badge-archived">' + esc(n.type) + '</span> <span class="text-xs text-muted">(' + n.x + ', ' + n.y + ')</span></div>' +
                       '  <button type="button" class="btn btn-sm btn-ghost" data-del-node="' + n.id + '">Xóa</button>' +
                       '</div>'
                     );
                   }).join('')
                 : '<div class="text-xs text-muted">Chưa có node nào. Hãy thêm node ở cột phải.</div>') +
      '      </div>' +
      '    </div>' +
      '    <div class="stack-md">' +
      '      <form id="twm-node-form" class="outline-point-card stack-sm" novalidate>' +
      '        <h3 style="font-size:1.05rem">+ Thêm Node mới lên bản đồ</h3>' +
      '        <div class="grid-2">' +
      '          <div class="form-group" style="margin-bottom:0">' +
      '            <label class="form-label text-xs" for="nf-label">Tên Node <span class="required-mark">*</span></label>' +
      '            <input type="text" id="nf-label" name="label" class="form-control" placeholder="vd: Tiếng sáo" required>' +
      '            <div class="form-error"></div>' +
      '          </div>' +
      '          <div class="form-group" style="margin-bottom:0">' +
      '            <label class="form-label text-xs" for="nf-type">Loại Node</label>' +
      '            <select id="nf-type" name="type" class="form-select">' +
      '              <option value="character">Nhân vật</option>' +
      '              <option value="event">Sự kiện</option>' +
      '              <option value="conflict">Xung đột</option>' +
      '              <option value="symbol">Biểu tượng</option>' +
      '            </select>' +
      '          </div>' +
      '        </div>' +
      '        <div class="grid-2">' +
      '          <div class="form-group" style="margin-bottom:0">' +
      '            <label class="form-label text-xs" for="nf-x">Tọa độ X (40–760)</label>' +
      '            <input type="number" id="nf-x" name="x" class="form-control" value="400" min="40" max="760" required>' +
      '            <div class="form-error"></div>' +
      '          </div>' +
      '          <div class="form-group" style="margin-bottom:0">' +
      '            <label class="form-label text-xs" for="nf-y">Tọa độ Y (40–420)</label>' +
      '            <input type="number" id="nf-y" name="y" class="form-control" value="230" min="40" max="420" required>' +
      '            <div class="form-error"></div>' +
      '          </div>' +
      '        </div>' +
      '        <div class="form-group" style="margin-bottom:0">' +
      '          <label class="form-label text-xs" for="nf-role">Vai trò &amp; phân tích <span class="required-mark">*</span></label>' +
      '          <input type="text" id="nf-role" name="roleText" class="form-control" placeholder="Mô tả vai trò trong tác phẩm..." required>' +
      '          <div class="form-error"></div>' +
      '        </div>' +
      '        <button type="submit" class="btn btn-primary btn-sm">Lưu Node vào sơ đồ</button>' +
      '      </form>' +
      '      <form id="twm-edge-form" class="outline-point-card stack-sm" novalidate>' +
      '        <h3 style="font-size:1.05rem">+ Thêm Đường nối quan hệ</h3>' +
      '        <div class="grid-2">' +
      '          <div class="form-group" style="margin-bottom:0">' +
      '            <label class="form-label text-xs" for="ef-from">Từ Node</label>' +
      '            <select id="ef-from" name="from" class="form-select">' +
                     workNodes.map(function (n) { return '<option value="' + n.id + '">' + esc(n.label) + '</option>'; }).join('') +
      '            </select>' +
      '          </div>' +
      '          <div class="form-group" style="margin-bottom:0">' +
      '            <label class="form-label text-xs" for="ef-to">Đến Node</label>' +
      '            <select id="ef-to" name="to" class="form-select">' +
                     workNodes.map(function (n) { return '<option value="' + n.id + '">' + esc(n.label) + '</option>'; }).join('') +
      '            </select>' +
      '          </div>' +
      '        </div>' +
      '        <div class="form-group" style="margin-bottom:0">' +
      '          <label class="form-label text-xs" for="ef-label">Nhãn quan hệ <span class="required-mark">*</span></label>' +
      '          <input type="text" id="ef-label" name="label" class="form-control" placeholder="vd: đồng cảm, xung đột, thức tỉnh" required>' +
      '          <div class="form-error"></div>' +
      '        </div>' +
      '        <button type="submit" class="btn btn-secondary btn-sm"' + (workNodes.length < 2 ? ' disabled' : '') + '>Thêm quan hệ</button>' +
      '        <div class="stack-sm mt-2">' +
                 (work.edges || []).map(function (ed, idx) {
                   const fn = nodeMap[ed.from];
                   const tn = nodeMap[ed.to];
                   return (
                     '<div class="row-between text-xs" style="padding:6px 8px;background:var(--color-bg-secondary);border-radius:var(--radius-sm)">' +
                     '  <span>' + esc(fn ? fn.label : ed.from) + ' → <strong>' + esc(ed.label) + '</strong> → ' + esc(tn ? tn.label : ed.to) + '</span>' +
                     '  <button type="button" class="btn btn-sm btn-ghost" data-del-edge="' + idx + '">✕</button>' +
                     '</div>'
                   );
                 }).join('') +
      '        </div>' +
      '      </form>' +
      '    </div>' +
      '  </div>' +
      '</section>'
    );
  }

  function drawBuilderSvg(work, workNodes) {
    const svg = doc.getElementById('twm-builder-svg');
    if (!svg) return;
    svg.innerHTML = '';
    const ns = 'http://www.w3.org/2000/svg';
    const colors = {
      character: 'var(--node-character)',
      event: 'var(--node-event)',
      conflict: 'var(--node-conflict)',
      symbol: 'var(--node-symbol)'
    };
    const nodeMap = {};
    workNodes.forEach(function (n) { nodeMap[n.id] = n; });

    (work.edges || []).forEach(function (ed) {
      const a = nodeMap[ed.from];
      const b = nodeMap[ed.to];
      if (!a || !b) return;
      const line = doc.createElementNS(ns, 'line');
      line.setAttribute('x1', a.x);
      line.setAttribute('y1', a.y);
      line.setAttribute('x2', b.x);
      line.setAttribute('y2', b.y);
      line.setAttribute('stroke', 'var(--color-border-strong)');
      line.setAttribute('stroke-width', '2');
      svg.appendChild(line);

      const t = doc.createElementNS(ns, 'text');
      t.setAttribute('x', (a.x + b.x) / 2);
      t.setAttribute('y', (a.y + b.y) / 2 - 5);
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-size', '11');
      t.setAttribute('fill', 'var(--color-text-secondary)');
      t.textContent = ed.label;
      svg.appendChild(t);
    });

    workNodes.forEach(function (n) {
      const c = doc.createElementNS(ns, 'circle');
      c.setAttribute('cx', n.x);
      c.setAttribute('cy', n.y);
      c.setAttribute('r', '22');
      c.setAttribute('fill', colors[n.type] || colors.character);
      c.setAttribute('stroke', '#FFFFFF');
      c.setAttribute('stroke-width', '2');
      svg.appendChild(c);

      const txt = doc.createElementNS(ns, 'text');
      txt.setAttribute('x', n.x);
      txt.setAttribute('y', n.y + 36);
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('font-size', '12');
      txt.setAttribute('font-weight', '600');
      txt.setAttribute('fill', 'var(--color-text-primary)');
      txt.textContent = n.label;
      svg.appendChild(txt);
    });

    svg.addEventListener('click', function (e) {
      const rect = svg.getBoundingClientRect();
      const x = Math.round(((e.clientX - rect.left) / rect.width) * 800);
      const y = Math.round(((e.clientY - rect.top) / rect.height) * 460);
      const xInp = doc.getElementById('nf-x');
      const yInp = doc.getElementById('nf-y');
      if (xInp && yInp) {
        xInp.value = Math.max(40, Math.min(760, x));
        yInp.value = Math.max(40, Math.min(420, y));
        VanFlow.UI.toast('Đã lấy tọa độ (' + xInp.value + ', ' + yInp.value + ')', 'info');
      }
    });
  }

  function openWorkModal(existingWork) {
    const isEdit = Boolean(existingWork);
    const esc = VanFlow.UI.escapeHtml;
    const bodyHtml =
      '<form id="work-modal-form" class="stack-sm" novalidate>' +
      '  <div class="form-group"><label class="form-label">Tên tác phẩm <span class="required-mark">*</span></label>' +
      '    <input type="text" name="title" class="form-control" value="' + esc(isEdit ? existingWork.title : '') + '" required><div class="form-error"></div></div>' +
      '  <div class="grid-2">' +
      '    <div class="form-group"><label class="form-label">Tác giả <span class="required-mark">*</span></label>' +
      '      <input type="text" name="author" class="form-control" value="' + esc(isEdit ? existingWork.author : '') + '" required><div class="form-error"></div></div>' +
      '    <div class="form-group"><label class="form-label">Năm sáng tác <span class="required-mark">*</span></label>' +
      '      <input type="number" name="year" class="form-control" value="' + esc(isEdit ? existingWork.year : 1960) + '" required><div class="form-error"></div></div>' +
      '  </div>' +
      '  <div class="grid-2">' +
      '    <div class="form-group"><label class="form-label">Thể loại</label>' +
      '      <select name="genreId" class="form-select">' +
             genres.map(function (g) {
               return '<option value="' + g.id + '"' + (isEdit && existingWork.genreId === g.id ? ' selected' : '') + '>' + esc(g.name) + '</option>';
             }).join('') +
      '      </select></div>' +
      '    <div class="form-group"><label class="form-label">Khối lớp</label>' +
      '      <input type="text" name="grade" class="form-control" value="' + esc(isEdit ? existingWork.grade : 'Lớp 12') + '"></div>' +
      '  </div>' +
      '  <div class="form-group"><label class="form-label">Tóm tắt học thuật <span class="required-mark">*</span></label>' +
      '    <textarea name="summary" class="form-textarea" rows="3" required>' + esc(isEdit ? existingWork.summary : '') + '</textarea><div class="form-error"></div></div>' +
      '</form>';

    VanFlow.UI.openModal({
      title: isEdit ? 'Chỉnh sửa tác phẩm' : 'Thêm tác phẩm mới',
      bodyHtml: bodyHtml,
      actions: [
        { label: 'Hủy', className: 'btn-secondary' },
        {
          label: isEdit ? 'Lưu thay đổi' : 'Tạo tác phẩm',
          className: 'btn-primary',
          onClick: async function (close) {
            const form = doc.getElementById('work-modal-form');
            const rules = {
              title: { required: true, minLength: 2 },
              author: { required: true, minLength: 2 },
              year: { required: true, numberRange: [1000, 2027] },
              summary: { required: true, minLength: 20 }
            };
            const check = VanFlow.Validator.validateForm(form, rules);
            if (!check.valid) return;

            const user = VanFlow.Auth.getCurrentUser();
            const payload = {
              title: form.title.value.trim(),
              author: form.author.value.trim(),
              year: Number(form.year.value),
              genreId: form.genreId.value,
              grade: form.grade.value.trim() || 'Lớp 12',
              summary: form.summary.value.trim()
            };

            if (isEdit) {
              await VanFlow.API.update('works', existingWork.id, payload);
              VanFlow.UI.toast('Đã cập nhật tác phẩm.', 'success');
            } else {
              const created = await VanFlow.API.create('works', Object.assign({
                period: 'Chương trình Ngữ văn THPT',
                mainThemes: ['Giá trị hiện thực', 'Giá trị nhân đạo'],
                artisticValues: ['Nghệ thuật xây dựng tình huống & ngôn ngữ giàu tính tạo hình'],
                excerpts: [{ id: 'ex-' + Date.now(), heading: 'Phân đoạn trọng tâm', text: payload.summary, note: 'Ghi chú giáo viên biên soạn.' }],
                edges: [],
                emotionalArc: [{ label: 'Mở đầu', value: 40 }, { label: 'Cao trào', value: 85 }],
                quotes: [{ id: 'q-' + Date.now(), tag: 'Trọng tâm', text: payload.summary }],
                authorId: user.id,
                status: 'published'
              }, payload));
              selectedWorkId = created.id;
              VanFlow.UI.toast('Đã thêm tác phẩm mới.', 'success');
            }
            close();
            loadAll();
          }
        }
      ]
    });
  }

  function bindWorkEvents(activeWork, workNodes) {
    doc.getElementById('twm-search').addEventListener('input', function (e) {
      searchQuery = e.target.value;
      renderPage();
    });
    doc.getElementById('twm-status').addEventListener('change', function (e) {
      filterStatus = e.target.value;
      renderPage();
    });
    doc.getElementById('twm-add-work-btn').addEventListener('click', function () {
      openWorkModal(null);
    });

    doc.querySelectorAll('[data-select-map]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedWorkId = btn.getAttribute('data-select-map');
        renderPage();
        const sec = doc.getElementById('twm-builder-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      });
    });

    doc.querySelectorAll('[data-edit-work]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const w = works.find(function (item) { return item.id === btn.getAttribute('data-edit-work'); });
        if (w) openWorkModal(w);
      });
    });

    doc.querySelectorAll('[data-archive-work]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-archive-work');
        VanFlow.UI.confirmModal('Lưu trữ mềm tác phẩm này (trạng thái archived)? Bạn vẫn có thể khôi phục lại sau.', async function () {
          await VanFlow.API.softDelete('works', id);
          VanFlow.UI.toast('Đã lưu trữ tác phẩm.', 'info');
          loadAll();
        });
      });
    });

    doc.querySelectorAll('[data-restore-work]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        await VanFlow.API.restore('works', btn.getAttribute('data-restore-work'), 'published');
        VanFlow.UI.toast('Đã khôi phục tác phẩm về Đã xuất bản.', 'success');
        loadAll();
      });
    });

    if (!activeWork) return;
    drawBuilderSvg(activeWork, workNodes);

    const nodeForm = doc.getElementById('twm-node-form');
    const nodeRules = {
      label: { required: true, minLength: 2 },
      x: { required: true, numberRange: [40, 760] },
      y: { required: true, numberRange: [40, 420] },
      roleText: { required: true, minLength: 5 }
    };
    VanFlow.Validator.bindLiveClear(nodeForm, nodeRules);
    nodeForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!VanFlow.Validator.validateForm(nodeForm, nodeRules).valid) return;
      await VanFlow.API.create('workNodes', {
        workId: activeWork.id,
        type: nodeForm.type.value,
        label: nodeForm.label.value.trim(),
        subtitle: 'Nút giáo viên bổ sung',
        x: Number(nodeForm.x.value),
        y: Number(nodeForm.y.value),
        excerptId: activeWork.excerpts && activeWork.excerpts[0] ? activeWork.excerpts[0].id : '',
        roleText: nodeForm.roleText.value.trim(),
        traits: ['Điểm nhấn'],
        artSignificance: 'Bổ sung trực quan trên bản đồ tác phẩm.',
        quote: nodeForm.roleText.value.trim(),
        status: 'active'
      });
      VanFlow.UI.toast('Đã thêm Node mới lên sơ đồ.', 'success');
      loadAll();
    });

    doc.querySelectorAll('[data-del-node]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nid = btn.getAttribute('data-del-node');
        VanFlow.UI.confirmModal('Xóa Node này khỏi bản đồ?', async function () {
          await VanFlow.API.remove('workNodes', nid);
          const cleanedEdges = (activeWork.edges || []).filter(function (ed) {
            return ed.from !== nid && ed.to !== nid;
          });
          await VanFlow.API.update('works', activeWork.id, { edges: cleanedEdges });
          VanFlow.UI.toast('Đã xóa Node.', 'success');
          loadAll();
        });
      });
    });

    const edgeForm = doc.getElementById('twm-edge-form');
    const edgeRules = { label: { required: true, minLength: 2 } };
    VanFlow.Validator.bindLiveClear(edgeForm, edgeRules);
    edgeForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!VanFlow.Validator.validateForm(edgeForm, edgeRules).valid) return;
      if (edgeForm.from.value === edgeForm.to.value) {
        VanFlow.UI.toast('Vui lòng chọn 2 Node khác nhau để tạo đường nối.', 'warning');
        return;
      }
      const nextEdges = (activeWork.edges || []).slice();
      nextEdges.push({
        from: edgeForm.from.value,
        to: edgeForm.to.value,
        label: edgeForm.label.value.trim(),
        type: 'solidarity'
      });
      await VanFlow.API.update('works', activeWork.id, { edges: nextEdges });
      VanFlow.UI.toast('Đã thêm đường nối quan hệ.', 'success');
      loadAll();
    });

    doc.querySelectorAll('[data-del-edge]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const idx = Number(btn.getAttribute('data-del-edge'));
        const nextEdges = (activeWork.edges || []).slice();
        nextEdges.splice(idx, 1);
        await VanFlow.API.update('works', activeWork.id, { edges: nextEdges });
        VanFlow.UI.toast('Đã xóa đường nối.', 'info');
        loadAll();
      });
    });
  }

  init();
})(window);
