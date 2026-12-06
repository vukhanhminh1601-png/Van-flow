/**
 * VănFlow — Student Hierarchical Outline Builder (js/modules/student-outline.js)
 * Hỗ trợ Drag & Drop + mũi tên ↑/↓, Ngân hàng dẫn chứng, Thanh tiến độ & AI-1.
 */
(function (global) {
  'use strict';

  const doc = global.document;
  let works = [];
  let outlines = [];
  let currentWork = null;
  let state = {
    id: null,
    title: '',
    workId: '',
    intro: '',
    points: [],
    artSection: '',
    conclusion: ''
  };
  let activePointIndex = 0;
  let quoteFilter = '';
  let dragSrcIndex = null;

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'student-outline',
      pageTitle: 'Lập dàn ý trực quan',
      subtitle: 'Kéo-thả sắp xếp luận điểm, chèn dẫn chứng và nhận gợi ý dàn ý AI-1',
      allowedRoles: ['student']
    });
    if (!ok) return;

    const root = doc.getElementById('student-outline-root');
    root.innerHTML = VanFlow.UI.renderSkeleton(5);

    try {
      const user = VanFlow.Auth.getCurrentUser();
      const [allWorks, allOutlines] = await Promise.all([
        VanFlow.API.list('works'),
        VanFlow.API.list('outlines')
      ]);

      works = allWorks.filter(function (w) { return w.status === 'published'; });
      outlines = allOutlines;

      if (!works.length) {
        root.innerHTML = VanFlow.UI.renderEmptyState({
          title: 'Chưa có tác phẩm để lập dàn ý',
          description: 'Hiện chưa có tác phẩm nào ở trạng thái Đã xuất bản.'
        });
        return;
      }

      const params = new URLSearchParams(global.location.search);
      const reqWorkId = params.get('workId');
      currentWork = works.find(function (w) { return w.id === reqWorkId; }) || works[0];

      // Ưu tiên nạp dàn ý cá nhân của học sinh cho tác phẩm này, nếu chưa có thì nạp mẫu hoặc tạo mới
      const myDraft = outlines.find(function (o) {
        return !o.isTemplate && o.authorId === user.id && o.workId === currentWork.id;
      });
      if (myDraft) {
        loadOutlineIntoState(myDraft, false);
      } else {
        const tpl = outlines.find(function (o) {
          return o.isTemplate && o.workId === currentWork.id;
        });
        if (tpl) {
          loadOutlineIntoState(tpl, true);
        } else {
          resetEmptyOutline(currentWork);
        }
      }

      renderWorkspace();
    } catch (err) {
      root.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retry = root.querySelector('[data-state-retry]');
      if (retry) retry.addEventListener('click', init);
    }
  }

  function loadOutlineIntoState(outlineObj, asNewCopy) {
    state = {
      id: asNewCopy ? null : outlineObj.id,
      title: asNewCopy ? 'Dàn ý của tôi: ' + currentWork.title : outlineObj.title,
      workId: outlineObj.workId,
      intro: outlineObj.intro || '',
      points: (outlineObj.points || []).map(function (p, i) {
        return {
          id: p.id || 'pt-' + Date.now() + '-' + i,
          title: p.title || '',
          evidences: Array.isArray(p.evidences) ? p.evidences.slice() : []
        };
      }),
      artSection: outlineObj.artSection || '',
      conclusion: outlineObj.conclusion || ''
    };
    activePointIndex = 0;
  }

  function resetEmptyOutline(work) {
    state = {
      id: null,
      title: 'Dàn ý phân tích: ' + work.title,
      workId: work.id,
      intro: '',
      points: [
        { id: 'pt-' + Date.now(), title: 'Luận điểm 1: Đặt vấn đề trọng tâm', evidences: [''] }
      ],
      artSection: '',
      conclusion: ''
    };
    activePointIndex = 0;
  }

  function computeCompleteness() {
    let score = 0;
    const checks = [];
    const hasIntro = state.intro.trim().length >= 15;
    const validPoints = state.points.filter(function (p) { return p.title.trim().length >= 5; });
    const evidenceCount = state.points.reduce(function (sum, p) {
      return sum + p.evidences.filter(function (ev) { return ev.trim().length >= 5; }).length;
    }, 0);
    const hasArt = state.artSection.trim().length >= 10;
    const hasConcl = state.conclusion.trim().length >= 15;

    if (hasIntro) score += 20;
    if (validPoints.length >= 2) score += 30;
    else if (validPoints.length === 1) score += 15;
    if (evidenceCount >= 3) score += 25;
    else if (evidenceCount >= 1) score += 12;
    if (hasArt) score += 10;
    if (hasConcl) score += 15;

    checks.push((hasIntro ? '✓ ' : '○ ') + 'Mở bài');
    checks.push((validPoints.length >= 2 ? '✓ ' : '○ ') + validPoints.length + ' luận điểm');
    checks.push((evidenceCount >= 3 ? '✓ ' : '○ ') + evidenceCount + ' dẫn chứng');
    checks.push((hasArt ? '✓ ' : '○ ') + 'Nghệ thuật');
    checks.push((hasConcl ? '✓ ' : '○ ') + 'Kết bài');

    return { percent: Math.min(100, score), summary: checks.join(' • ') };
  }

  function renderWorkspace() {
    const root = doc.getElementById('student-outline-root');
    const esc = VanFlow.UI.escapeHtml;
    const user = VanFlow.Auth.getCurrentUser();

    const availableTemplates = outlines.filter(function (o) {
      return o.workId === currentWork.id && (o.isTemplate || o.authorId === user.id);
    });
    const comp = computeCompleteness();

    root.innerHTML =
      '<div class="card">' +
      '  <div class="card-body stack-md">' +
      '    <div class="row-between">' +
      '      <div class="row-wrap">' +
      '        <div>' +
      '          <label class="form-label text-xs" for="so-work-select">Tác phẩm đang lập dàn ý</label>' +
      '          <select id="so-work-select" class="form-select" style="width:auto">' +
                   works.map(function (w) {
                     return '<option value="' + w.id + '"' + (w.id === currentWork.id ? ' selected' : '') + '>' + esc(w.title + ' — ' + w.author) + '</option>';
                   }).join('') +
      '          </select>' +
      '        </div>' +
      '        <div>' +
      '          <label class="form-label text-xs" for="so-template-select">Nạp khung mẫu / bản đã lưu</label>' +
      '          <select id="so-template-select" class="form-select" style="width:auto">' +
      '            <option value="">-- Chọn khung hoặc tạo mới --</option>' +
                   availableTemplates.map(function (o) {
                     return '<option value="' + o.id + '">' + esc((o.isTemplate ? '[Mẫu GV] ' : '[Của tôi] ') + o.title) + '</option>';
                   }).join('') +
      '          </select>' +
      '        </div>' +
      '      </div>' +
      '      <div class="row-wrap">' +
      '        <button type="button" class="btn btn-sm btn-outline" id="so-new-btn">+ Tạo trắng</button>' +
      '        <button type="button" class="btn btn-sm btn-secondary" id="so-save-btn">Lưu nháp</button>' +
      '        <button type="button" class="btn btn-sm btn-primary" id="so-to-writing-btn">Đưa sang Viết bài →</button>' +
      '      </div>' +
      '    </div>' +
      '    <div>' +
      '      <div class="row-between text-xs mb-4" style="margin-bottom:6px">' +
      '        <strong>Tiến độ cấu trúc dàn ý: ' + comp.percent + '%</strong>' +
      '        <span class="text-muted" id="so-comp-text">' + esc(comp.summary) + '</span>' +
      '      </div>' +
      '      <div class="progress-track"><div class="progress-fill" id="so-comp-fill" style="width:' + comp.percent + '%"></div></div>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div class="outline-layout">' +
      '  <section class="card">' +
      '    <div class="card-header">' +
      '      <h2 class="card-title">Cây dàn ý phân cấp (Kéo-thả hoặc dùng mũi tên)</h2>' +
      '      <button type="button" class="btn btn-sm btn-primary" id="so-add-point-btn">+ Thêm luận điểm</button>' +
      '    </div>' +
      '    <div class="card-body stack-md" id="so-editor-body">' +
      '      <div class="form-group">' +
      '        <label class="form-label" for="so-title">Tiêu đề dàn ý <span class="required-mark">*</span></label>' +
      '        <input type="text" id="so-title" class="form-control" value="' + esc(state.title) + '">' +
      '        <div class="form-error" id="so-title-err"></div>' +
      '      </div>' +
      '      <div class="form-group">' +
      '        <label class="form-label" for="so-intro">1. Mở bài (Giới thiệu tác giả, tác phẩm, vấn đề nghị luận)</label>' +
      '        <textarea id="so-intro" class="form-textarea" rows="3">' + esc(state.intro) + '</textarea>' +
      '      </div>' +
      '      <div>' +
      '        <div class="row-between mb-4" style="margin-bottom:8px">' +
      '          <strong class="text-sm">2. Thân bài — Các luận điểm &amp; Dẫn chứng</strong>' +
      '          <span class="text-xs text-muted">Click chọn một luận điểm để chèn dẫn chứng từ cột phải</span>' +
      '        </div>' +
      '        <div class="stack-md" id="so-points-list"></div>' +
      '      </div>' +
      '      <div class="form-group">' +
      '        <label class="form-label" for="so-art">3. Đánh giá đặc sắc nghệ thuật</label>' +
      '        <textarea id="so-art" class="form-textarea" rows="2">' + esc(state.artSection) + '</textarea>' +
      '      </div>' +
      '      <div class="form-group" style="margin-bottom:0">' +
      '        <label class="form-label" for="so-conclusion">4. Kết bài (Khẳng định giá trị &amp; liên hệ)</label>' +
      '        <textarea id="so-conclusion" class="form-textarea" rows="2">' + esc(state.conclusion) + '</textarea>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +
      '  <aside class="stack-md">' +
      '    <section class="card">' +
      '      <div class="card-header"><h2 class="card-title">AI-1: Gợi ý dàn ý</h2></div>' +
      '      <div class="card-body stack-sm">' +
      '        <div class="form-group" style="margin-bottom:8px">' +
      '          <label class="form-label text-xs" for="so-ai-topic">Nhập đề bài / trọng tâm cần gợi ý</label>' +
      '          <input type="text" id="so-ai-topic" class="form-control" placeholder="vd: Phân tích tâm lý Mị trong đêm tình mùa xuân">' +
      '        </div>' +
      '        <button type="button" class="btn btn-primary btn-sm" id="so-ai-btn">Tạo gợi ý dàn ý AI-1</button>' +
      '        <div id="so-ai-box"></div>' +
      '      </div>' +
      '    </section>' +
      '    <section class="card">' +
      '      <div class="card-header">' +
      '        <h2 class="card-title">Ngân hàng dẫn chứng</h2>' +
      '        <span class="badge badge-gold">' + (currentWork.quotes ? currentWork.quotes.length : 0) + ' chi tiết</span>' +
      '      </div>' +
      '      <div class="card-body stack-sm">' +
      '        <input type="search" id="so-quote-search" class="form-control" placeholder="Lọc dẫn chứng theo từ khóa..." value="' + esc(quoteFilter) + '">' +
      '        <div id="so-quote-bank" class="stack-sm"></div>' +
      '      </div>' +
      '    </section>' +
      '  </aside>' +
      '</div>';

    renderPointsList();
    renderQuoteBank();
    bindEditorEvents();
  }

  function updateProgressUI() {
    const comp = computeCompleteness();
    const textEl = doc.getElementById('so-comp-text');
    const fillEl = doc.getElementById('so-comp-fill');
    if (textEl) textEl.textContent = comp.summary;
    if (fillEl) fillEl.style.width = comp.percent + '%';
    const pctLabel = fillEl && fillEl.parentElement && fillEl.parentElement.previousElementSibling.querySelector('strong');
    if (pctLabel) pctLabel.textContent = 'Tiến độ cấu trúc dàn ý: ' + comp.percent + '%';
  }

  function renderPointsList() {
    const list = doc.getElementById('so-points-list');
    const esc = VanFlow.UI.escapeHtml;
    if (!state.points.length) {
      list.innerHTML = '<div class="text-sm text-muted">Chưa có luận điểm nào. Nhấn "+ Thêm luận điểm" để bắt đầu.</div>';
      return;
    }

    list.innerHTML = state.points.map(function (pt, idx) {
      const isSelected = idx === activePointIndex;
      return (
        '<div class="outline-point-card" draggable="true" data-pt-idx="' + idx + '" style="' + (isSelected ? 'border-color:var(--color-accent-primary);' : '') + '">' +
        '  <div class="row-between mb-4" style="margin-bottom:10px">' +
        '    <div class="row-wrap">' +
        '      <span class="drag-handle" title="Kéo để sắp xếp">⋮⋮ Kéo</span>' +
        '      <strong class="text-sm">Luận điểm #' + (idx + 1) + '</strong>' +
        (isSelected ? '<span class="badge badge-active">Đang chọn chèn dẫn chứng</span>' : '') +
        '    </div>' +
        '    <div class="row-wrap">' +
        '      <button type="button" class="btn btn-sm btn-ghost" data-move-up="' + idx + '"' + (idx === 0 ? ' disabled' : '') + ' aria-label="Đưa luận điểm lên">↑</button>' +
        '      <button type="button" class="btn btn-sm btn-ghost" data-move-down="' + idx + '"' + (idx === state.points.length - 1 ? ' disabled' : '') + ' aria-label="Đưa luận điểm xuống">↓</button>' +
        '      <button type="button" class="btn btn-sm btn-ghost" data-del-pt="' + idx + '" aria-label="Xóa luận điểm">✕</button>' +
        '    </div>' +
        '  </div>' +
        '  <input type="text" class="form-control mb-4" style="margin-bottom:10px" data-pt-title="' + idx + '" value="' + esc(pt.title) + '" placeholder="Nhập câu luận điểm chính...">' +
        '  <div class="stack-sm">' +
             pt.evidences.map(function (ev, evIdx) {
               return (
                 '<div class="row-wrap" style="flex-wrap:nowrap">' +
                 '  <input type="text" class="form-control" data-ev-pt="' + idx + '" data-ev-idx="' + evIdx + '" value="' + esc(ev) + '" placeholder="Luận cứ / dẫn chứng minh họa...">' +
                 '  <button type="button" class="btn btn-sm btn-ghost" data-del-ev="' + idx + ':' + evIdx + '" aria-label="Xóa dẫn chứng">✕</button>' +
                 '</div>'
               );
             }).join('') +
        '  </div>' +
        '  <div class="mt-2"><button type="button" class="btn btn-sm btn-outline" data-add-ev="' + idx + '">+ Thêm luận cứ</button></div>' +
        '</div>'
      );
    }).join('');

    list.querySelectorAll('.outline-point-card').forEach(function (card) {
      const idx = Number(card.getAttribute('data-pt-idx'));
      card.addEventListener('click', function () {
        if (activePointIndex !== idx) {
          activePointIndex = idx;
          renderPointsList();
        }
      });
      card.addEventListener('dragstart', function (e) {
        dragSrcIndex = idx;
        card.classList.add('is-dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
      });
      card.addEventListener('dragend', function () {
        card.classList.remove('is-dragging');
      });
      card.addEventListener('dragover', function (e) {
        e.preventDefault();
        card.classList.add('is-drag-over');
      });
      card.addEventListener('dragleave', function () {
        card.classList.remove('is-drag-over');
      });
      card.addEventListener('drop', function (e) {
        e.preventDefault();
        card.classList.remove('is-drag-over');
        if (dragSrcIndex !== null && dragSrcIndex !== idx) {
          const moved = state.points.splice(dragSrcIndex, 1)[0];
          state.points.splice(idx, 0, moved);
          activePointIndex = idx;
          dragSrcIndex = null;
          renderPointsList();
          updateProgressUI();
        }
      });
    });

    list.querySelectorAll('[data-pt-title]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        state.points[Number(inp.getAttribute('data-pt-title'))].title = inp.value;
        updateProgressUI();
      });
    });

    list.querySelectorAll('[data-ev-pt]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        const pIdx = Number(inp.getAttribute('data-ev-pt'));
        const eIdx = Number(inp.getAttribute('data-ev-idx'));
        state.points[pIdx].evidences[eIdx] = inp.value;
        updateProgressUI();
      });
    });

    list.querySelectorAll('[data-add-ev]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const idx = Number(btn.getAttribute('data-add-ev'));
        state.points[idx].evidences.push('');
        renderPointsList();
      });
    });

    list.querySelectorAll('[data-del-ev]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const parts = btn.getAttribute('data-del-ev').split(':');
        state.points[Number(parts[0])].evidences.splice(Number(parts[1]), 1);
        renderPointsList();
        updateProgressUI();
      });
    });

    list.querySelectorAll('[data-move-up]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const idx = Number(btn.getAttribute('data-move-up'));
        if (idx > 0) {
          const tmp = state.points[idx - 1];
          state.points[idx - 1] = state.points[idx];
          state.points[idx] = tmp;
          activePointIndex = idx - 1;
          renderPointsList();
        }
      });
    });

    list.querySelectorAll('[data-move-down]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const idx = Number(btn.getAttribute('data-move-down'));
        if (idx < state.points.length - 1) {
          const tmp = state.points[idx + 1];
          state.points[idx + 1] = state.points[idx];
          state.points[idx] = tmp;
          activePointIndex = idx + 1;
          renderPointsList();
        }
      });
    });

    list.querySelectorAll('[data-del-pt]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const idx = Number(btn.getAttribute('data-del-pt'));
        state.points.splice(idx, 1);
        if (activePointIndex >= state.points.length) activePointIndex = Math.max(0, state.points.length - 1);
        renderPointsList();
        updateProgressUI();
      });
    });
  }

  function renderQuoteBank() {
    const bank = doc.getElementById('so-quote-bank');
    const esc = VanFlow.UI.escapeHtml;
    const quotes = (currentWork.quotes || []).filter(function (q) {
      if (!quoteFilter) return true;
      return (q.tag + ' ' + q.text).toLowerCase().indexOf(quoteFilter.toLowerCase()) !== -1;
    });

    if (!quotes.length) {
      bank.innerHTML = '<div class="text-xs text-muted">Không có dẫn chứng khớp từ khóa.</div>';
      return;
    }

    bank.innerHTML = quotes.map(function (q) {
      return (
        '<div class="quote-bank-item">' +
        '  <div class="row-between mb-4" style="margin-bottom:6px">' +
        '    <span class="badge badge-gold">' + esc(q.tag) + '</span>' +
        '    <button type="button" class="btn btn-sm btn-outline" data-insert-quote="' + esc(q.id) + '">+ Chèn vào LĐ #' + (activePointIndex + 1) + '</button>' +
        '  </div>' +
        '  <div class="text-xs">' + esc(q.text) + '</div>' +
        '</div>'
      );
    }).join('');

    bank.querySelectorAll('[data-insert-quote]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const q = (currentWork.quotes || []).find(function (item) {
          return item.id === btn.getAttribute('data-insert-quote');
        });
        if (!q) return;
        if (!state.points.length) {
          state.points.push({ id: 'pt-' + Date.now(), title: 'Luận điểm 1', evidences: [] });
          activePointIndex = 0;
        }
        state.points[activePointIndex].evidences.push('[' + q.tag + '] ' + q.text);
        renderPointsList();
        updateProgressUI();
        VanFlow.UI.toast('Đã chèn dẫn chứng vào Luận điểm #' + (activePointIndex + 1), 'success');
      });
    });
  }

  async function saveOutline(statusValue) {
    const titleInp = doc.getElementById('so-title');
    const titleErr = doc.getElementById('so-title-err');
    state.title = titleInp.value.trim();
    if (!state.title) {
      titleInp.classList.add('is-invalid');
      titleErr.textContent = 'Tiêu đề dàn ý không được để trống.';
      titleInp.focus();
      return null;
    }
    titleInp.classList.remove('is-invalid');
    titleErr.textContent = '';

    const user = VanFlow.Auth.getCurrentUser();
    const payload = {
      workId: currentWork.id,
      title: state.title,
      authorId: user.id,
      isTemplate: false,
      intro: state.intro,
      points: state.points,
      artSection: state.artSection,
      conclusion: state.conclusion,
      status: statusValue || 'draft'
    };

    let saved;
    if (state.id) {
      saved = await VanFlow.API.update('outlines', state.id, payload);
    } else {
      saved = await VanFlow.API.create('outlines', payload);
      state.id = saved.id;
    }
    outlines = await VanFlow.API.list('outlines', { ignoreSim: true });
    return saved;
  }

  async function runAiOutline() {
    const aiBox = doc.getElementById('so-ai-box');
    const topicInp = doc.getElementById('so-ai-topic');
    aiBox.innerHTML = VanFlow.UI.renderSkeleton(3);

    const res = await VanFlow.AISim.suggestOutline({
      work: currentWork,
      topic: topicInp.value
    });

    if (!res.ok) {
      VanFlow.AISim.renderAIErrorBox(aiBox, res, {
        onEdit: function () { topicInp.focus(); },
        onRetry: runAiOutline,
        onManual: function () {
          doc.getElementById('so-add-point-btn').focus();
          VanFlow.UI.toast('Bạn có thể tự thêm luận điểm thủ công bên cột trái.', 'info');
        }
      });
      return;
    }

    const esc = VanFlow.UI.escapeHtml;
    aiBox.innerHTML =
      '<div class="ai-result-box stack-sm">' +
      '  <strong>' + esc(res.data.title) + '</strong>' +
      '  <div class="text-xs"><strong>Mở bài:</strong> ' + esc(res.data.intro) + '</div>' +
      '  <ul class="text-xs" style="margin:0 0 0 16px">' +
           res.data.points.map(function (p) { return '<li>' + esc(p.title) + '</li>'; }).join('') +
      '  </ul>' +
      '  <div class="text-xs text-muted"><strong>Giải thích AI-1:</strong> ' + esc(res.explanation) + '</div>' +
      '  <div class="row-wrap">' +
      '    <button type="button" class="btn btn-sm btn-primary" id="so-ai-accept">Chấp nhận</button>' +
      '    <button type="button" class="btn btn-sm btn-secondary" id="so-ai-save">Chấp nhận &amp; Lưu</button>' +
      '    <button type="button" class="btn btn-sm btn-ghost" id="so-ai-reject">Từ chối</button>' +
      '  </div>' +
      '</div>';

    const applyAi = function () {
      state.title = res.data.title;
      state.intro = res.data.intro;
      state.points = res.data.points;
      state.artSection = res.data.artSection;
      state.conclusion = res.data.conclusion;
      renderWorkspace();
    };

    doc.getElementById('so-ai-accept').addEventListener('click', function () {
      applyAi();
      VanFlow.UI.toast('Đã đưa gợi ý AI-1 vào trình soạn dàn ý để bạn chỉnh sửa.', 'success');
    });

    doc.getElementById('so-ai-save').addEventListener('click', async function () {
      applyAi();
      await saveOutline('draft');
      VanFlow.UI.toast('Đã áp dụng và lưu nháp dàn ý AI-1!', 'success');
    });

    doc.getElementById('so-ai-reject').addEventListener('click', function () {
      aiBox.innerHTML = '';
      VanFlow.UI.toast('Đã bỏ qua gợi ý AI-1.', 'info');
    });
  }

  function bindEditorEvents() {
    doc.getElementById('so-work-select').addEventListener('change', function (e) {
      const next = works.find(function (w) { return w.id === e.target.value; });
      if (!next) return;
      currentWork = next;
      const tpl = outlines.find(function (o) { return o.isTemplate && o.workId === next.id; });
      if (tpl) loadOutlineIntoState(tpl, true);
      else resetEmptyOutline(next);
      renderWorkspace();
    });

    doc.getElementById('so-template-select').addEventListener('change', function (e) {
      const found = outlines.find(function (o) { return o.id === e.target.value; });
      if (!found) return;
      loadOutlineIntoState(found, found.isTemplate);
      renderWorkspace();
      VanFlow.UI.toast('Đã nạp dữ liệu dàn ý vào trình chỉnh sửa.', 'info');
    });

    doc.getElementById('so-new-btn').addEventListener('click', function () {
      resetEmptyOutline(currentWork);
      renderWorkspace();
    });

    doc.getElementById('so-add-point-btn').addEventListener('click', function () {
      state.points.push({
        id: 'pt-' + Date.now(),
        title: 'Luận điểm ' + (state.points.length + 1) + ': ',
        evidences: ['']
      });
      activePointIndex = state.points.length - 1;
      renderPointsList();
      updateProgressUI();
    });

    doc.getElementById('so-title').addEventListener('input', function (e) { state.title = e.target.value; });
    doc.getElementById('so-intro').addEventListener('input', function (e) { state.intro = e.target.value; updateProgressUI(); });
    doc.getElementById('so-art').addEventListener('input', function (e) { state.artSection = e.target.value; updateProgressUI(); });
    doc.getElementById('so-conclusion').addEventListener('input', function (e) { state.conclusion = e.target.value; updateProgressUI(); });

    doc.getElementById('so-quote-search').addEventListener('input', function (e) {
      quoteFilter = e.target.value;
      renderQuoteBank();
    });

    doc.getElementById('so-save-btn').addEventListener('click', async function () {
      const saved = await saveOutline('draft');
      if (saved) VanFlow.UI.toast('Đã lưu nháp dàn ý thành công.', 'success');
    });

    doc.getElementById('so-to-writing-btn').addEventListener('click', async function () {
      const saved = await saveOutline('published');
      if (saved) {
        global.location.href =
          'student-writing.html?workId=' + encodeURIComponent(currentWork.id) +
          '&outlineId=' + encodeURIComponent(saved.id);
      }
    });

    doc.getElementById('so-ai-btn').addEventListener('click', runAiOutline);
  }

  init();
})(window);
