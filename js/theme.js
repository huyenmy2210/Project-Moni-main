/* Chạy trước khi trình duyệt vẽ trang để tránh nháy nền sáng. */
(() => {
  const root = document.documentElement;
  const key = 'moni.theme';
  // CSS đọc data-theme để chọn màu. Hàm này cập nhật cả biểu tượng và nhãn.
  function apply(theme) {
    const dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#141713' : '#f5f6f3';
    document.querySelectorAll('.theme-control, [data-theme-toggle]').forEach(button => {
      button.classList.toggle('is-dark', dark);
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', 'Chế độ tối');
      const label = button.querySelector('span:last-child');
      if (label) label.textContent = dark ? 'Chế độ tối' : 'Chế độ sáng';
      const icon = button.querySelector('img');
      if (icon) icon.src = icon.src.replace(/(moon|sun)\.svg$/, dark ? 'moon.svg' : 'sun.svg');
    });
  }
  // Lấy lại chế độ đã chọn khi tải trang hoặc quay lại bằng nút Back.
  function restore() {
    let theme = root.dataset.theme || 'light';
    try { theme = localStorage.getItem(key) || theme; } catch {}
    apply(theme);
  }
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', e => { if (e.key === key) apply(e.newValue); });
  document.addEventListener('DOMContentLoaded', () => {
    restore();
    document.querySelectorAll('.theme-control, [data-theme-toggle]').forEach(button => {
      button.addEventListener('click', () => {
        const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        apply(theme);
        try { localStorage.setItem(key, theme); } catch {}
        document.dispatchEvent(new CustomEvent('moni:theme', { detail: theme }));
      });
    });
  });
})();
