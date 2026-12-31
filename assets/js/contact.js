// 連絡先ページ専用。このリポジトリにはメールアドレスを置かない。
// KEY / USER / HOST は空にしておき、公開時に tools/build_site.py が Secret の値から埋め込む。
// 利用者が「表示する」ボタンを押したとき（実際の操作のみ）に初めて組み立てる。
// 設定方法は README.md の「連絡先（メールアドレス）」を参照。
(function () {
  'use strict';
  var KEY = [];
  var USER = [];   // @ の前
  var HOST = [];   // @ の後
  function unmask(a) {
    var s = '';
    for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ KEY[i % KEY.length]);
    return s;
  }

  var box = document.getElementById('contact-box');
  if (!box) return;
  var ja = document.documentElement.lang === 'ja';
  var T = ja
    ? { show: 'メールアドレスを表示する', copy: 'コピー', copied: 'コピーしました', fail: 'コピーできませんでした' }
    : { show: 'Show email address', copy: 'Copy', copied: 'Copied', fail: 'Could not copy' };

  var out = box.querySelector('.contact-address');
  var nojs = box.querySelector('.contact-nojs');
  if (nojs) nojs.remove();

  if (!USER.length || !HOST.length) {          // ローカルプレビューなど、未設定の場合
    var none = document.createElement('p');
    none.className = 'note';
    none.textContent = ja ? 'この環境ではアドレスが設定されていません。' : 'No address is configured in this environment.';
    box.appendChild(none);
    return;
  }

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tool-btn reveal-btn';
  btn.textContent = T.show;
  box.appendChild(btn);

  var addr = null;
  var status = document.createElement('span');
  status.className = 'note';
  status.setAttribute('role', 'status');

  btn.addEventListener('click', function (ev) {
    if (addr === null) {
      if (!ev.isTrusted) return;             // スクリプトからの擬似クリックでは表示しない
      addr = unmask(USER) + '@' + unmask(HOST);
      var link = document.createElement('a');
      link.href = 'mailto:' + addr;
      link.textContent = addr;
      out.replaceChildren(link);
      out.classList.remove('masked');
      btn.textContent = T.copy;
      box.appendChild(status);
      return;
    }
    if (!navigator.clipboard) { status.textContent = ' ' + T.fail; return; }
    navigator.clipboard.writeText(addr).then(
      function () { status.textContent = ' ' + T.copied; },
      function () { status.textContent = ' ' + T.fail; });
  });
})();
