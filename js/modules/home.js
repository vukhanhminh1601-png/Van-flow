/**
 * VănFlow — Guest Home Page Logic (js/modules/home.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  VanFlow.UI.applySavedPreferences();
  VanFlow.UI.initDemoBar();

  const themeBtn = doc.getElementById('home-theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      VanFlow.UI.toggleTheme();
    });
  }

  let works = [];
  let genres = [];
  let searchQuery = '';
  let genreFilter = 'all';

  async function loadData() {
    const grid = doc.getElementById('home-works-grid');
    grid.innerHTML = '<div class="grid-3">' + VanFlow.UI.renderSkeleton(3) + VanFlow.UI.renderSkeleton(3) + VanFlow.UI.renderSkeleton(3) + '</div>';

    try {
      const res = await Promise.all([
        VanFlow.API.list('works'),
        VanFlow.API.list('genres', { ignoreSim: true })
      ]);
      works = res[0].filter(function (w) { return w.status === 'published'; });
      genres = res[1];

      const genreSelect = doc.getElementById('home-genre');
      genreSelect.innerHTML = '<option value="all">Tất cả thể loại</option>' +
        genres.map(function (g) {
          return '<option value="' + VanFlow.UI.escapeHtml(g.id) + '">' + VanFlow.UI.escapeHtml(g.name) + '</option>';
        }).join('');
      genreSelect.value = genreFilter;

      renderWorks();
    } catch (err) {
      grid.innerHTML = VanFlow.UI.renderErrorState({ description: err.message });
      const retryBtn = grid.querySelector('[data-state-retry]');
      if (retryBtn) retryBtn.addEventListener('click', loadData);
    }
  }

  function renderWorks() {
    const grid = doc.getElementById('home-works-grid');
    const genreMap = {};
    genres.forEach(function (g) { genreMap[g.id] = g.name; });

    const filtered = works.filter(function (w) {
      if (genreFilter !== 'all' && w.genreId !== genreFilter) return false;
      if (searchQuery) {
        const hay = (w.title + ' ' + w.author + ' ' + w.summary).toLowerCase();
        if (hay.indexOf(searchQuery) === -1) return false;
      }
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = VanFlow.UI.renderEmptyState({
        title: 'Chưa có tác phẩm phù hợp',
        description: 'Hãy thử đổi từ khóa tìm kiếm hoặc chọn thể loại khác.',
        ctaLabel: searchQuery || genreFilter !== 'all' ? 'Xóa bộ lọc' : ''
      });
      const cta = grid.querySelector('[data-state-cta]');
      if (cta) {
        cta.addEventListener('click', function () {
          searchQuery = '';
          genreFilter = 'all';
          doc.getElementById('home-search').value = '';
          doc.getElementById('home-genre').value = 'all';
          renderWorks();
        });
      }
      return;
    }

    grid.innerHTML = '<div class="grid-3">' + filtered.map(function (w) {
      return (
        '<article class="card work-card">' +
        '  <div class="card-body">' +
        '    <div class="row-between mb-4" style="margin-bottom:10px">' +
        '      <span class="badge badge-gold">' + VanFlow.UI.escapeHtml(genreMap[w.genreId] || 'Ngữ văn') + '</span>' +
        '      <span class="text-xs text-muted">' + VanFlow.UI.escapeHtml(w.grade) + ' • ' + w.year + '</span>' +
        '    </div>' +
        '    <h3 style="font-size:1.35rem;margin-bottom:4px">' + VanFlow.UI.escapeHtml(w.title) + '</h3>' +
        '    <div class="text-xs text-muted mb-4" style="margin-bottom:10px">Tác giả: ' + VanFlow.UI.escapeHtml(w.author) + '</div>' +
        '    <p class="text-sm text-muted" style="margin-bottom:0">' + VanFlow.UI.escapeHtml(w.summary) + '</p>' +
        '  </div>' +
        '  <div class="card-footer row-between">' +
        '    <a href="pages/visitor-preview.html?workId=' + encodeURIComponent(w.id) + '" class="btn btn-sm btn-primary">Xem bản đồ mẫu</a>' +
        '    <a href="pages/login.html" class="btn btn-sm btn-ghost">Học đầy đủ →</a>' +
        '  </div>' +
        '</article>'
      );
    }).join('') + '</div>';
  }

  doc.getElementById('home-search').addEventListener('input', function (e) {
    searchQuery = e.target.value.trim().toLowerCase();
    renderWorks();
  });
  doc.getElementById('home-genre').addEventListener('change', function (e) {
    genreFilter = e.target.value;
    renderWorks();
  });

  loadData();
})(window);
