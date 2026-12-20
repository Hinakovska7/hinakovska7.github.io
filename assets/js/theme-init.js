// <head> で同期的に読み込み、初回描画前に保存済みテーマを適用する（ちらつき防止）。
(function () {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  } catch (e) { /* localStorage が使えない環境では OS 設定に従う */ }
})();
