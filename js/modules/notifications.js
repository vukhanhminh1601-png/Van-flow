/**
 * VănFlow — Notifications Center Logic (js/modules/notifications.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;
  let filterType = 'all';
  let onlyUnread = false;
  let searchQuery = '';

  async function init() {
    const ok = await VanFlow.UI.renderAppShell({
      activeNav: 'notifications',
      pageTitle: 'Thông báo hệ thống',
      subtitle: 'Theo dõi kết quả chấm bài, hạn nộp đề mới và cảnh báo tài khoản',
      allowedRoles: ['student', 'teacher', 'admin']
    });
    if (!ok) return;

    await loadAndRender();
  }

  async function loadAndRender() {
    const container = doc.getElementById('notifications-container');
    container.innerHTML = VanFlow.UI.renderSkeleton(4);

    try {
      const user = VanFlow.Auth.getCurrentUser();
      const all = await VanFlow.API.list('notifications');
      const mine = all
        .filter(function (n) { return n.userId === user.id; })
        .sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });

      const filtered = mine.filter(function (item) {
        if (filterType !== 'all' && item.type !== filterType) return false;
        if (onlyUnread && item.read) return false;
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const text = (item.title + ' ' + item.message).toLowerCase();
          if (text.indexOf(q) === -1) return false;
        }
        return true;
      });

      const unreadCount = mine.filter(function (n) { return !n.read; }).length;

      container.innerHTML =
        '<div class="card">' +
        '  <div class="card-header">' +
        '    <div class="row-wrap">' +
        '      <select id="nt-filter-type" class="form-select" style="width:auto" aria-label="Lọc theo loại thông báo">' +
        '        <option value="all"' + (filterType === 'all' ? ' selected' : '') + '>Tất cả loại</option>' +
        '        <option value="grade"' + (filterType === 'grade' ? ' selected' : '') + '>Chấm điểm</option>' +
        '        <option value="assignment"' + (filterType === 'assignment' ? ' selected' : '') + '>Đề bài mới</option>' +
        '        <option value="submission"' + (filterType === 'submission' ? ' selected' : '') + '>Bài nộp</option>' +
        '        <option value="system"' + (filterType === 'system' ? ' selected' : '') + '>Hệ thống</option>' +
        '      </select>' +
        '      <input type="search" id="nt-search" class="form-control" style="width:230px" placeholder="Tìm nội dung thông báo..." value="' + VanFlow.UI.escapeHtml(searchQuery) + '">' +
        '      <label class="row-wrap text-sm" style="cursor:pointer">' +
        '        <input type="checkbox" id="nt-only-unread"' + (onlyUnread ? ' checked' : '') + '> Chỉ chưa đọc (' + unreadCount + ')' +
        '      </label>' +
        '    </div>' +
        '    <button type="button" class="btn btn-sm btn-outline" id="nt-mark-all"' + (unreadCount === 0 ? ' disabled' : '') + '>Đánh dấu tất cả đã đọc</button>' +
        '  </div>' +
        '  <div id="nt-list-body"></div>' +
        '</div>';

      const listBody = doc.getElementById('nt-list-body');
      if (filtered.length === 0) {
        listBody.innerHTML =
          '<div class="card-body">' +
          VanFlow.UI.renderEmptyState({
            title: 'Không có thông báo phù hợp',
            description: 'Bạn đã xem hết thông báo hoặc bộ lọc hiện tại không có kết quả.',
            ctaLabel: filterType !== 'all' || onlyUnread || searchQuery ? 'Xóa bộ lọc' : ''
          }) +
          '</div>';
        const cta = listBody.querySelector('[data-state-cta]');
        if (cta) {
          cta.addEventListener('click', function () {
            filterType = 'all';
            onlyUnread = false;
            searchQuery = '';
            loadAndRender();
          });
        }
      } else {
        listBody.innerHTML = filtered
          .map(function (item) {
            return (
              '<article class="notif-item ' + (item.read ? '' : 'is-unread') + '">' +
              '  <div class="row-wrap" style="align-items:flex-start;flex:1;flex-wrap:nowrap">' +
              '    <span class="notif-dot ' + (item.read ? 'is-read' : '') + '" aria-hidden="true"></span>' +
              '    <div>' +
              '      <div class="row-wrap">' +
              '        <strong>' + VanFlow.UI.escapeHtml(item.title) + '</strong>' +
              '        <span class="badge badge-gold">' + VanFlow.UI.escapeHtml(item.type) + '</span>' +
              '      </div>' +
              '      <p class="text-sm text-muted mt-2" style="margin-bottom:4px">' + VanFlow.UI.escapeHtml(item.message) + '</p>' +
              '      <div class="text-xs text-muted">' + VanFlow.UI.formatDateTime(item.createdAt) + '</div>' +
              '    </div>' +
              '  </div>' +
              '  <div class="row-wrap">' +
              (item.read
                ? ''
                : '<button type="button" class="btn btn-sm btn-secondary" data-mark-read="' + item.id + '">Đã đọc</button>') +
              '    <button type="button" class="btn btn-sm btn-ghost" data-del-notif="' + item.id + '" aria-label="Xóa thông báo">Xóa</button>' +
              '  </div>' +
              '</article>'
            );
          })
          .join('');
      }

      doc.getElementById('nt-filter-type').addEventListener('change', function (e) {
        filterType = e.target.value;
        loadAndRender();
      });

      doc.getElementById('nt-only-unread').addEventListener('change', function (e) {
        onlyUnread = e.target.checked;
        loadAndRender();
      });

      doc.getElementById('nt-search').addEventListener('input', function (e) {
        searchQuery = e.target.value.trim();
        loadAndRender();
      });

      const markAllBtn = doc.getElementById('nt-mark-all');
      if (markAllBtn) {
        markAllBtn.addEventListener('click', async function () {
          const unreadItems = mine.filter(function (n) { return !n.read; });
          await Promise.all(
            unreadItems.map(function (n) {
              return VanFlow.API.update('notifications', n.id, { read: true });
            })
          );
          VanFlow.UI.toast('Đã đánh dấu toàn bộ thông báo là đã đọc.', 'success');
          init();
        });
      }

      listBody.querySelectorAll('[data-mark-read]').forEach(function (btn) {
        btn.addEventListener('click', async function () {
          await VanFlow.API.update('notifications', btn.getAttribute('data-mark-read'), { read: true });
          VanFlow.UI.toast('Đã đánh dấu thông báo đã đọc.', 'info');
          init();
        });
      });

      listBody.querySelectorAll('[data-del-notif]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-del-notif');
          VanFlow.UI.confirmModal('Bạn có chắc muốn xóa thông báo này?', async function () {
            await VanFlow.API.remove('notifications', id);
            VanFlow.UI.toast('Đã xóa thông báo.', 'success');
            init();
          });
        });
      });
    } catch (err) {
      container.innerHTML = VanFlow.UI.renderErrorState({
        description: err.message
      });
      const retryBtn = container.querySelector('[data-state-retry]');
      if (retryBtn) retryBtn.addEventListener('click', loadAndRender);
    }
  }

  init();
})(window);
