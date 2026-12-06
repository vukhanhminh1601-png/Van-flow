/**
 * VănFlow — Interactive SVG Work Map, Emotional Arc & AI-3 Summary (js/work-map.js)
 * Dùng chung cho visitor-preview.html và student-work-view.html.
 */
(function (global) {
  'use strict';

  const VanFlow = (global.VanFlow = global.VanFlow || {});

  const NODE_TYPE_META = {
    character: { label: 'Nhân vật', colorVar: 'var(--node-character)', shape: 'circle' },
    event: { label: 'Sự kiện', colorVar: 'var(--node-event)', shape: 'rect' },
    conflict: { label: 'Xung đột', colorVar: 'var(--node-conflict)', shape: 'diamond' },
    symbol: { label: 'Biểu tượng', colorVar: 'var(--node-symbol)', shape: 'hex' }
  };

  function createSvgEl(tag, attrs) {
    const el = global.document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function renderWorkMap(container, work, nodes, options) {
    if (!container || !work) return;
    const opts = options || {};
    const doc = global.document;
    const esc = VanFlow.UI.escapeHtml;

    let filterType = 'all';
    let searchText = '';
    let selectedNodeId = nodes.length ? nodes[0].id : null;
    let zoom = 1;
    let focusReading = false;
    let activeAiMode = 'quick30s';

    container.innerHTML =
      '<div class="stack-lg" id="wm-root">' +
      '  <div class="card">' +
      '    <div class="card-body row-between">' +
      '      <div>' +
      '        <div class="row-wrap">' +
      '          <h2 style="font-size:1.55rem">' + esc(work.title) + '</h2>' +
      '          <span class="badge badge-gold">' + esc(work.author) + ' • ' + esc(work.year) + '</span>' +
                 VanFlow.UI.statusBadge(work.status) +
      '        </div>' +
      '        <p class="text-sm text-muted mt-2" style="margin-bottom:0">' + esc(work.summary) + '</p>' +
      '      </div>' +
      '      <div class="row-wrap">' +
      '        <button type="button" class="btn btn-sm btn-outline" id="wm-font-dec" aria-label="Giảm cỡ chữ đọc">A-</button>' +
      '        <button type="button" class="btn btn-sm btn-outline" id="wm-font-inc" aria-label="Tăng cỡ chữ đọc">A+</button>' +
      '        <button type="button" class="btn btn-sm btn-secondary" id="wm-focus-toggle">Đọc tập trung</button>' +
               (opts.extraHeaderHtml || '') +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="split-view" id="wm-split">' +
      '    <section class="card" aria-label="Văn bản phân đoạn tác phẩm">' +
      '      <div class="card-header">' +
      '        <h3 class="card-title">Nội dung đọc &amp; Phân đoạn học tập</h3>' +
      '        <span class="text-xs text-muted">Chọn nút trên sơ đồ để cuộn tới đoạn liên quan</span>' +
      '      </div>' +
      '      <div class="card-body stack-md reading-prose" id="wm-excerpts-list" style="max-height:660px;overflow-y:auto">' +
               renderExcerptsHtml(work.excerpts || [], null) +
      '      </div>' +
      '    </section>' +
      '    <section class="stack-md svg-column" aria-label="Bản đồ SVG và phân tích chi tiết">' +
      '      <div class="card">' +
      '        <div class="svg-toolbar">' +
      '          <div class="row-wrap">' +
      '            <select id="wm-node-filter" class="form-select" style="width:auto;padding:6px 10px" aria-label="Lọc loại nút">' +
      '              <option value="all">Tất cả nút (' + nodes.length + ')</option>' +
      '              <option value="character">Nhân vật (Hình tròn)</option>' +
      '              <option value="event">Sự kiện (Hình chữ nhật)</option>' +
      '              <option value="conflict">Xung đột (Hình thoi)</option>' +
      '              <option value="symbol">Biểu tượng (Lục giác)</option>' +
      '            </select>' +
      '            <input type="search" id="wm-node-search" class="form-control" style="width:170px;padding:6px 10px" placeholder="Tìm nút..." aria-label="Tìm nút trên bản đồ">' +
      '          </div>' +
      '          <div class="row-wrap">' +
      '            <button type="button" class="btn btn-sm btn-outline" id="wm-zoom-out" aria-label="Thu nhỏ bản đồ">-</button>' +
      '            <span class="text-xs" id="wm-zoom-label">100%</span>' +
      '            <button type="button" class="btn btn-sm btn-outline" id="wm-zoom-in" aria-label="Phóng to bản đồ">+</button>' +
      '            <button type="button" class="btn btn-sm btn-ghost" id="wm-zoom-reset">Đặt lại</button>' +
      '          </div>' +
      '        </div>' +
      '        <div class="svg-canvas-wrap" id="wm-svg-wrap">' +
      '          <svg id="wm-svg" viewBox="0 0 800 460" role="img" aria-label="Bản đồ quan hệ nhân vật và sự kiện tác phẩm"></svg>' +
      '          <div class="svg-tooltip hidden" id="wm-tooltip"></div>' +
      '        </div>' +
      '        <div class="node-detail-panel" id="wm-node-detail"></div>' +
      '      </div>' +
      '      <div class="card emotional-arc-card">' +
      '        <div class="card-header">' +
      '          <h3 class="card-title">Trục diễn biến tâm lý (Emotional Arc)</h3>' +
      '          <span class="text-xs text-muted">Cường độ cảm xúc theo tiến trình</span>' +
      '        </div>' +
      '        <div class="card-body">' +
      '          <svg id="wm-arc-svg" viewBox="0 0 760 190" style="width:100%;height:auto" role="img" aria-label="Biểu đồ diễn biến tâm lý"></svg>' +
      '        </div>' +
      '      </div>' +
      '      <div class="card">' +
      '        <div class="card-header">' +
      '          <h3 class="card-title">AI-3: Tóm tắt thông minh</h3>' +
      '          <button type="button" class="btn btn-sm btn-primary" id="wm-ai-run">Tạo tóm tắt</button>' +
      '        </div>' +
      '        <div class="card-body">' +
      '          <div class="ai-summary-tabs">' +
      '            <button type="button" class="btn btn-sm btn-outline ai-tab-btn is-active" data-ai-mode="quick30s">Tóm tắt 30 giây</button>' +
      '            <button type="button" class="btn btn-sm btn-outline ai-tab-btn" data-ai-mode="characters">Nét chính nhân vật</button>' +
      '            <button type="button" class="btn btn-sm btn-outline ai-tab-btn" data-ai-mode="values">Nội dung &amp; Nghệ thuật</button>' +
      '          </div>' +
      '          <div id="wm-ai-output" class="text-sm text-muted">Chọn chế độ rồi nhấn “Tạo tóm tắt” để AI-3 tổng hợp nhanh.</div>' +
      '        </div>' +
      '      </div>' +
      '    </section>' +
      '  </div>' +
      '</div>';

    function renderExcerptsHtml(excerpts, highlightId) {
      if (!excerpts.length) {
        return '<p class="text-sm text-muted">Tác phẩm chưa có đoạn phân tích mẫu.</p>';
      }
      return excerpts
        .map(function (ex) {
          const cls = ex.id === highlightId ? 'excerpt-item is-highlighted' : 'excerpt-item';
          return (
            '<article class="' + cls + '" id="excerpt-' + esc(ex.id) + '">' +
            '  <h4 style="font-size:1.05rem;margin-bottom:6px;color:var(--color-accent-primary)">' + esc(ex.heading) + '</h4>' +
            '  <p style="margin-bottom:8px">' + esc(ex.text) + '</p>' +
            '  <div class="text-xs text-muted" style="font-family:var(--font-sans)"><strong>Ghi chú học thuật:</strong> ' + esc(ex.note || '') + '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    function drawMap() {
      const svg = doc.getElementById('wm-svg');
      const tooltip = doc.getElementById('wm-tooltip');
      if (!svg) return;

      const vbW = 800 / zoom;
      const vbH = 460 / zoom;
      const vbX = (800 - vbW) / 2;
      const vbY = (460 - vbH) / 2;
      svg.setAttribute('viewBox', vbX + ' ' + vbY + ' ' + vbW + ' ' + vbH);
      doc.getElementById('wm-zoom-label').textContent = Math.round(zoom * 100) + '%';

      svg.innerHTML = '';
      const defs = createSvgEl('defs');
      const marker = createSvgEl('marker', {
        id: 'wm-arrow',
        viewBox: '0 0 10 10',
        refX: '9',
        refY: '5',
        markerWidth: '6',
        markerHeight: '6',
        orient: 'auto-start-reverse'
      });
      marker.appendChild(createSvgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'var(--color-border-strong)' }));
      defs.appendChild(marker);
      svg.appendChild(defs);

      const nodeMap = {};
      nodes.forEach(function (n) { nodeMap[n.id] = n; });

      // Draw edges
      (work.edges || []).forEach(function (edge) {
        const fromNode = nodeMap[edge.from];
        const toNode = nodeMap[edge.to];
        if (!fromNode || !toNode) return;

        const g = createSvgEl('g');
        const line = createSvgEl('line', {
          x1: fromNode.x,
          y1: fromNode.y,
          x2: toNode.x,
          y2: toNode.y,
          stroke: edge.type === 'conflict' ? 'var(--color-accent-crimson)' : 'var(--color-border-strong)',
          'stroke-width': '2',
          'stroke-dasharray': edge.type === 'catalyst' ? '5 4' : 'none',
          'marker-end': 'url(#wm-arrow)',
          opacity: '0.78'
        });
        const midX = (fromNode.x + toNode.x) / 2;
        const midY = (fromNode.y + toNode.y) / 2 - 6;

        const pill = createSvgEl('rect', {
          x: midX - 54,
          y: midY - 11,
          width: 108,
          height: 18,
          rx: 6,
          fill: 'var(--color-bg-card)',
          stroke: 'var(--color-border)',
          'stroke-width': '1'
        });
        const label = createSvgEl('text', {
          x: midX,
          y: midY + 1,
          'text-anchor': 'middle',
          'font-size': '10.5',
          fill: 'var(--color-text-secondary)'
        });
        label.textContent = edge.label || '';

        g.appendChild(line);
        g.appendChild(pill);
        g.appendChild(label);
        svg.appendChild(g);
      });

      // Draw nodes
      nodes.forEach(function (node) {
        const meta = NODE_TYPE_META[node.type] || NODE_TYPE_META.character;
        const matchFilter = filterType === 'all' || node.type === filterType;
        const matchSearch =
          !searchText ||
          (node.label + ' ' + (node.subtitle || '') + ' ' + (node.roleText || '')).toLowerCase().indexOf(searchText) !== -1;
        const isDimmed = !(matchFilter && matchSearch);
        const isSelected = node.id === selectedNodeId;

        const g = createSvgEl('g', {
          class: 'svg-node' + (isDimmed ? ' is-dimmed' : '') + (isSelected ? ' is-selected' : ''),
          transform: 'translate(' + node.x + ',' + node.y + ')',
          tabindex: '0',
          role: 'button',
          'aria-label': meta.label + ': ' + node.label
        });

        let shapeEl;
        if (meta.shape === 'rect') {
          shapeEl = createSvgEl('rect', {
            x: -36, y: -24, width: 72, height: 48, rx: 10,
            fill: meta.colorVar, stroke: '#FFFFFF', 'stroke-width': '2', class: 'svg-node-ring'
          });
        } else if (meta.shape === 'diamond') {
          shapeEl = createSvgEl('polygon', {
            points: '0,-32 38,0 0,32 -38,0',
            fill: meta.colorVar, stroke: '#FFFFFF', 'stroke-width': '2', class: 'svg-node-ring'
          });
        } else if (meta.shape === 'hex') {
          shapeEl = createSvgEl('polygon', {
            points: '-28,-18 0,-32 28,-18 28,18 0,32 -28,18',
            fill: meta.colorVar, stroke: '#FFFFFF', 'stroke-width': '2', class: 'svg-node-ring'
          });
        } else {
          shapeEl = createSvgEl('circle', {
            r: 28,
            fill: meta.colorVar, stroke: '#FFFFFF', 'stroke-width': '2', class: 'svg-node-ring'
          });
        }

        const badgeText = createSvgEl('text', {
          y: 4,
          'text-anchor': 'middle',
          'font-size': '11',
          'font-weight': '700',
          fill: '#FFFFFF'
        });
        badgeText.textContent = meta.label.slice(0, 2).toUpperCase();

        const titleBg = createSvgEl('rect', {
          x: -72, y: 34, width: 144, height: 22, rx: 6,
          fill: 'var(--color-bg-card)', stroke: 'var(--color-border)', 'stroke-width': '1'
        });
        const titleEl = createSvgEl('text', {
          y: 49,
          'text-anchor': 'middle',
          'font-size': '11.5',
          'font-weight': '600',
          fill: 'var(--color-text-primary)'
        });
        titleEl.textContent = node.label;

        g.appendChild(shapeEl);
        g.appendChild(badgeText);
        g.appendChild(titleBg);
        g.appendChild(titleEl);

        g.addEventListener('mouseenter', function () {
          if (!tooltip) return;
          tooltip.textContent = meta.label + ' • ' + node.label + (node.subtitle ? ': ' + node.subtitle : '');
          tooltip.classList.remove('hidden');
        });
        g.addEventListener('mousemove', function (ev) {
          if (!tooltip) return;
          const wrapRect = doc.getElementById('wm-svg-wrap').getBoundingClientRect();
          tooltip.style.left = Math.min(wrapRect.width - 220, Math.max(8, ev.clientX - wrapRect.left + 12)) + 'px';
          tooltip.style.top = Math.max(8, ev.clientY - wrapRect.top - 28) + 'px';
        });
        g.addEventListener('mouseleave', function () {
          if (tooltip) tooltip.classList.add('hidden');
        });
        g.addEventListener('click', function () { selectNode(node.id, true); });
        g.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            selectNode(node.id, true);
          }
        });

        svg.appendChild(g);
      });
    }

    function selectNode(nodeId, scrollExcerpt) {
      selectedNodeId = nodeId;
      const node = nodes.find(function (n) { return n.id === nodeId; });
      drawMap();
      const panel = doc.getElementById('wm-node-detail');
      if (!node || !panel) return;
      const meta = NODE_TYPE_META[node.type] || NODE_TYPE_META.character;
      const traitsHtml = (node.traits || [])
        .map(function (t) { return '<span class="badge badge-archived">' + esc(t) + '</span>'; })
        .join(' ');

      panel.innerHTML =
        '<div class="row-between">' +
        '  <div class="row-wrap">' +
        '    <span class="badge badge-gold">' + esc(meta.label) + '</span>' +
        '    <strong style="font-size:1.05rem">' + esc(node.label) + '</strong>' +
        '  </div>' +
        '  <span class="text-xs text-muted">' + esc(node.subtitle || '') + '</span>' +
        '</div>' +
        '<p class="text-sm mt-2" style="margin-bottom:6px"><strong>Vai trò:</strong> ' + esc(node.roleText || '') + '</p>' +
        '<p class="text-sm" style="margin-bottom:8px"><strong>Ý nghĩa nghệ thuật:</strong> ' + esc(node.artSignificance || '') + '</p>' +
        '<div class="row-wrap mb-4" style="margin-bottom:8px">' + traitsHtml + '</div>' +
        '<div class="literary-quote" style="padding:10px 14px;font-size:0.92rem">' + esc(node.quote || '') + '</div>';

      const excerptsWrap = doc.getElementById('wm-excerpts-list');
      if (excerptsWrap) {
        excerptsWrap.innerHTML = renderExcerptsHtml(work.excerpts || [], node.excerptId);
        if (scrollExcerpt && node.excerptId) {
          const target = doc.getElementById('excerpt-' + node.excerptId);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      }
    }

    function drawEmotionalArc() {
      const arcSvg = doc.getElementById('wm-arc-svg');
      if (!arcSvg) return;
      const arc = work.emotionalArc || [];
      arcSvg.innerHTML = '';
      if (!arc.length) return;

      const padX = 64;
      const usableW = 760 - padX * 2;
      const topY = 24;
      const botY = 138;

      // Grid baseline
      [0, 50, 100].forEach(function (val) {
        const y = botY - ((val / 100) * (botY - topY));
        arcSvg.appendChild(createSvgEl('line', {
          x1: padX, y1: y, x2: 760 - padX, y2: y,
          stroke: 'var(--color-border)', 'stroke-dasharray': '3 3'
        }));
      });

      const pts = arc.map(function (pt, idx) {
        const x = arc.length === 1 ? 380 : padX + (idx * usableW) / (arc.length - 1);
        const y = botY - ((Math.max(0, Math.min(100, pt.value)) / 100) * (botY - topY));
        return { x: x, y: y, label: pt.label, value: pt.value };
      });

      let d = 'M ' + pts[0].x + ' ' + pts[0].y;
      for (let i = 1; i < pts.length; i++) {
        const cx = (pts[i - 1].x + pts[i].x) / 2;
        d += ' C ' + cx + ' ' + pts[i - 1].y + ', ' + cx + ' ' + pts[i].y + ', ' + pts[i].x + ' ' + pts[i].y;
      }

      arcSvg.appendChild(createSvgEl('path', {
        d: d,
        fill: 'none',
        stroke: 'var(--color-accent-crimson)',
        'stroke-width': '3'
      }));

      pts.forEach(function (pt) {
        arcSvg.appendChild(createSvgEl('circle', {
          cx: pt.x, cy: pt.y, r: 5.5,
          fill: 'var(--color-accent-gold)',
          stroke: 'var(--color-bg-card)',
          'stroke-width': '2'
        }));
        const valText = createSvgEl('text', {
          x: pt.x, y: pt.y - 10,
          'text-anchor': 'middle',
          'font-size': '10.5',
          'font-weight': '700',
          fill: 'var(--color-accent-crimson)'
        });
        valText.textContent = pt.value + '%';
        arcSvg.appendChild(valText);

        const lbl = createSvgEl('text', {
          x: pt.x, y: 165,
          'text-anchor': 'middle',
          'font-size': '10.5',
          fill: 'var(--color-text-secondary)'
        });
        lbl.textContent = pt.label.length > 18 ? pt.label.slice(0, 17) + '…' : pt.label;
        arcSvg.appendChild(lbl);
      });
    }

    async function runAiSummary() {
      const out = doc.getElementById('wm-ai-output');
      out.innerHTML = VanFlow.UI.renderSkeleton(2);
      const res = await VanFlow.AISim.summarizeWork(work, activeAiMode);
      if (!res.ok) {
        VanFlow.AISim.renderAIErrorBox(out, res, {
          onEdit: function () { VanFlow.UI.toast('Hãy chọn chế độ tóm tắt khác rồi thử lại.', 'info'); },
          onRetry: runAiSummary,
          onManual: function () { out.innerHTML = '<div class="text-xs text-muted">Bạn có thể tự đối chiếu văn bản phân đoạn và bản đồ SVG ở trên.</div>'; }
        });
        return;
      }
      out.innerHTML =
        '<div class="ai-result-box">' +
        '  <strong>' + esc(res.title) + '</strong>' +
        '  <p class="text-sm mt-2">' + esc(res.summary) + '</p>' +
        '  <ul class="text-sm" style="margin:6px 0 8px 18px">' +
             res.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') +
        '  </ul>' +
        '  <div class="text-xs text-muted"><strong>Cơ sở giải thích AI-3:</strong> ' + esc(res.explanation) + '</div>' +
        '</div>';
    }

    // Bind events
    doc.getElementById('wm-node-filter').addEventListener('change', function (e) {
      filterType = e.target.value;
      drawMap();
    });
    doc.getElementById('wm-node-search').addEventListener('input', function (e) {
      searchText = e.target.value.trim().toLowerCase();
      drawMap();
    });
    doc.getElementById('wm-zoom-in').addEventListener('click', function () {
      zoom = Math.min(1.6, Number((zoom + 0.15).toFixed(2)));
      drawMap();
    });
    doc.getElementById('wm-zoom-out').addEventListener('click', function () {
      zoom = Math.max(0.7, Number((zoom - 0.15).toFixed(2)));
      drawMap();
    });
    doc.getElementById('wm-zoom-reset').addEventListener('click', function () {
      zoom = 1;
      drawMap();
    });

    doc.getElementById('wm-focus-toggle').addEventListener('click', function (e) {
      focusReading = !focusReading;
      doc.getElementById('wm-root').classList.toggle('focus-reading-mode', focusReading);
      e.target.textContent = focusReading ? 'Hiện lại bản đồ SVG' : 'Đọc tập trung';
    });

    doc.getElementById('wm-font-inc').addEventListener('click', function () {
      const p = VanFlow.UI.getPrefs();
      VanFlow.UI.savePrefs({ readingFontSize: Math.min(22, (p.readingFontSize || 17) + 1) });
    });
    doc.getElementById('wm-font-dec').addEventListener('click', function () {
      const p = VanFlow.UI.getPrefs();
      VanFlow.UI.savePrefs({ readingFontSize: Math.max(14, (p.readingFontSize || 17) - 1) });
    });

    doc.querySelectorAll('.ai-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        doc.querySelectorAll('.ai-tab-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        activeAiMode = btn.getAttribute('data-ai-mode');
        runAiSummary();
      });
    });
    doc.getElementById('wm-ai-run').addEventListener('click', runAiSummary);

    drawEmotionalArc();
    if (selectedNodeId) {
      selectNode(selectedNodeId, false);
    } else {
      drawMap();
    }
  }

  VanFlow.WorkMap = {
    NODE_TYPE_META: NODE_TYPE_META,
    render: renderWorkMap
  };
})(window);
