// 本文に数式らしき記法があるページでだけ MathJax を読み込む。
// バージョンと SRI ハッシュは対で更新すること（README.md 参照）。
(function () {
  'use strict';
  var main = document.getElementById('main');
  if (!main || !/\$|\\\(|\\\[/.test(main.textContent)) return;

  window.MathJax = {
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']],
      processEscapes: true,
      tags: 'ams',
      // 集合論でよく使うマクロ。必要に応じて追加する。
      macros: {
        N: '{\\mathbb{N}}', Z: '{\\mathbb{Z}}', Q: '{\\mathbb{Q}}', R: '{\\mathbb{R}}',
        forces: '\\Vdash',
        restriction: '\\upharpoonright',
        dom: '\\operatorname{dom}', ran: '\\operatorname{ran}',
        cf: '\\operatorname{cf}', Ord: '\\mathrm{Ord}'
      }
    }
  };

  var s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/mathjax@4.1.3/tex-chtml.js';
  s.integrity = 'sha384-IgpmJyK7IVIVd18E1Ubslp9a1s6/6VBt9aJFbpzNIJPPMaxwEV7OxR/xY0hHbSck';
  s.crossOrigin = 'anonymous';
  s.async = true;
  document.head.appendChild(s);
})();
