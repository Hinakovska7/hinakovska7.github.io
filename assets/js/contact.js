// 連絡先ページ専用。メールアドレスは HTML に置かず、ここにマスクした数値列として持つ。
// 利用者が「表示する」ボタンを押したとき（実際の操作のみ）に初めて組み立てる。
// アドレスを変えるときは README.md の「連絡先（メールアドレス）」を参照。
(function () {
  'use strict';
  var KEY = [0x5a, 0x13, 0x7c, 0x21, 0x6e];
  var USER = [0x29, 0x7c, 0x1a, 0x48, 0x0f, 0x05, 0x7b, 0x15, 0x4f, 0x0f, 0x31, 0x7c, 0x0a, 0x52, 0x05, 0x3b];   // @ の前
  var HOST = [0x35, 0x66, 0x08, 0x4d, 0x01, 0x35, 0x78, 0x52, 0x42, 0x01, 0x37];   // @ の後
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
