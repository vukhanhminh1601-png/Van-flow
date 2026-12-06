/**
 * VănFlow — Reading & Appearance Settings (js/modules/settings.js)
 */
(function (global) {
  'use strict';

  const doc = global.document;

  async function init() {
    await VanFlow.UI.renderAppShell({
      activeNav: 'settings',
      pageTitle: 'Cài đặt đọc & Giao diện',
      subtitle: 'Tùy chỉnh chế độ sáng/tối, cỡ chữ đọc tác phẩm và tùy chọn thông báo'
    });

    const prefs = VanFlow.UI.getPrefs();
    const container = doc.getElementById('settings-container');

    container.innerHTML =
      '<div class="grid-2">' +
      '  <section class="card">' +
      '    <div class="card-header"><h2 class="card-title">Hiển thị & Trải nghiệm đọc sách</h2></div>' +
      '    <div class="card-body stack-md">' +
      '      <div class="toggle-row">' +
      '        <div>' +
      '          <strong>Chế độ Đọc đêm (Dark Mode)</strong>' +
      '          <div class="text-xs text-muted">Giảm chói mắt khi đọc văn bản dài vào buổi tối.</div>' +
      '        </div>' +
      '        <label class="toggle-switch">' +
      '          <input type="checkbox" id="st-dark-mode"' + (prefs.theme === 'dark' ? ' checked' : '') + ' aria-label="Bật tắt chế độ tối">' +
      '          <span class="toggle-slider"></span>' +
      '        </label>' +
      '      </div>' +
      '      <div class="form-group">' +
      '        <label class="form-label" for="st-font-size">Cỡ chữ đọc tác phẩm: <span id="st-font-val">' + prefs.readingFontSize + 'px</span></label>' +
      '        <input type="range" id="st-font-size" min="15" max="22" step="1" value="' + prefs.readingFontSize + '" style="width:100%">' +
      '      </div>' +
      '      <div class="form-group">' +
      '        <label class="form-label" for="st-line-height">Giãn dòng văn bản: <span id="st-lh-val">' + prefs.readingLineHeight + '</span></label>' +
      '        <input type="range" id="st-line-height" min="1.5" max="2.1" step="0.05" value="' + prefs.readingLineHeight + '" style="width:100%">' +
      '      </div>' +
      '      <div class="toggle-row" style="border-top:1px solid var(--color-border);padding-top:14px">' +
      '        <div>' +
      '          <strong>Nhận thông báo hạn nộp &amp; kết quả chấm</strong>' +
      '          <div class="text-xs text-muted">Hiển thị nhắc việc nổi bật tại thanh điều hướng.</div>' +
      '        </div>' +
      '        <label class="toggle-switch">' +
      '          <input type="checkbox" id="st-email-alerts"' + (prefs.emailAlerts ? ' checked' : '') + ' aria-label="Bật tắt nhắc việc">' +
      '          <span class="toggle-slider"></span>' +
      '        </label>' +
      '      </div>' +
      '      <div class="row-wrap">' +
      '        <button type="button" class="btn btn-primary" id="st-save-btn">Lưu cấu hình</button>' +
      '        <button type="button" class="btn btn-outline" id="st-reset-btn">Khôi phục mặc định</button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +
      '  <section class="card">' +
      '    <div class="card-header"><h2 class="card-title">Xem trước trang đọc tác phẩm</h2></div>' +
      '    <div class="card-body">' +
      '      <div class="reading-preview-box reading-prose">' +
      '        <h3 style="font-size:1.25rem;margin-bottom:10px">Vợ chồng A Phủ — Phân đoạn Đêm tình mùa xuân</h3>' +
      '        <p>Không khí xuân Hồng Ngài với sắc váy hoa phơi trên mỏm đá và âm thanh tiếng sáo gọi bạn tha thiết dần đánh thức ký ức thanh xuân đang ngủ quên trong tâm hồn Mị.</p>' +
      '        <p style="margin-bottom:0">Mỗi thay đổi về cỡ chữ, giãn dòng và nền sáng/tối ở cột bên trái sẽ cập nhật trực tiếp lên trang đọc văn bản và khung trích dẫn toàn hệ thống.</p>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +
      '</div>';

    const darkToggle = doc.getElementById('st-dark-mode');
    const fontRange = doc.getElementById('st-font-size');
    const lhRange = doc.getElementById('st-line-height');
    const alertsToggle = doc.getElementById('st-email-alerts');

    darkToggle.addEventListener('change', function () {
      VanFlow.UI.savePrefs({ theme: darkToggle.checked ? 'dark' : 'light' });
    });

    fontRange.addEventListener('input', function () {
      doc.getElementById('st-font-val').textContent = fontRange.value + 'px';
      VanFlow.UI.savePrefs({ readingFontSize: Number(fontRange.value) });
    });

    lhRange.addEventListener('input', function () {
      doc.getElementById('st-lh-val').textContent = lhRange.value;
      VanFlow.UI.savePrefs({ readingLineHeight: Number(lhRange.value) });
    });

    doc.getElementById('st-save-btn').addEventListener('click', function () {
      VanFlow.UI.savePrefs({
        theme: darkToggle.checked ? 'dark' : 'light',
        readingFontSize: Number(fontRange.value),
        readingLineHeight: Number(lhRange.value),
        emailAlerts: alertsToggle.checked
      });
      VanFlow.UI.toast('Đã lưu cài đặt đọc sách và giao diện.', 'success');
    });

    doc.getElementById('st-reset-btn').addEventListener('click', function () {
      VanFlow.UI.savePrefs({
        theme: 'light',
        readingFontSize: 17,
        readingLineHeight: 1.75,
        emailAlerts: true
      });
      VanFlow.UI.toast('Đã khôi phục cấu hình đọc mặc định.', 'info');
      init();
    });
  }

  init();
})(window);
