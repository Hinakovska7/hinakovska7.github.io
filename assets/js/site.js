// テーマ切替。
(function () {
  'use strict';
  var root = document.documentElement;
  var ja = root.lang === 'ja';

  // ---- テーマ切替: 自動(OS設定) -> ライト -> ダーク -> 自動
  var LABELS = ja
    ? { auto: '自動', light: 'ライト', dark: 'ダーク', prefix: 'テーマ: ' }
    : { auto: 'Auto', light: 'Light', dark: 'Dark', prefix: 'Theme: ' };
  var btn = document.getElementById('theme-toggle');

  function current() {
    var t = root.getAttribute('data-theme');
    return t === 'light' || t === 'dark' ? t : 'auto';
  }
  function render() {
    var m = current();
    btn.textContent = LABELS.prefix + LABELS[m];
    btn.setAttribute('aria-label', LABELS.prefix + LABELS[m]);
  }
  if (btn) {
    btn.hidden = false;
    render();
    btn.addEventListener('click', function () {
      var next = { auto: 'light', light: 'dark', dark: 'auto' }[current()];
      if (next === 'auto') root.removeAttribute('data-theme');
      else root.setAttribute('data-theme', next);
      try {
        if (next === 'auto') localStorage.removeItem('theme');
        else localStorage.setItem('theme', next);
      } catch (e) { /* 保存できなくても動作には影響しない */ }
      render();
    });
  }
})();
