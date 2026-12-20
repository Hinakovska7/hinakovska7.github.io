# hinakovska7.github.io

GitHub Pages で公開する個人サイト（日本語 / English、ビルド不要の静的 HTML）。

## 構成

```
index.html, notes/, links/, contact/, news/   日本語ページ（ルート）
en/ …                                          英語ページ（同じ構成）
notes/pdf/                                     数学ノートの PDF 置き場
assets/css/style.css                           スタイル（ライト: #ea5532 系 / ダーク: 青〜緑系）
assets/js/theme-init.js                        保存済みテーマの適用（<head> で同期読込）
assets/js/site.js                              テーマ切替
assets/js/contact.js                           連絡先ページ専用（メールアドレスの表示）
assets/js/math.js                              MathJax の設定と読み込み
favicon.ico, icon-192.png, apple-touch-icon.png   ファビコン（元画像は assets/favicon-source-64.png、64×64 のドット絵）
404.html, .nojekyll                            404 ページ / Jekyll 処理の無効化
robots.txt, sitemap.xml                        検索エンジン向け（連絡先ページは含めず noindex）
```

- 各ページは `ディレクトリ/index.html`。URL は `/research/` のように末尾スラッシュ形式で、ローカルでも GitHub Pages でも同じ。
- 日本語と英語は同じ相対位置に置き、ヘッダの言語リンクで対応ページへ移動する。
- ページを追加するときは、既存ページをコピーして日英の両方を作り、全ページの `<nav>` にリンクを足す。
- フォントはシステムフォントのみ。解析・コメント欄・外部フォントは使わない。外部通信は MathJax の CDN のみ（数式を含むページだけ）。

## ローカルでのプレビュー

```bash
python3 -m http.server 8000
```

ブラウザで `http://localhost:8000/` を開く（`file://` で直接開くとルート相対パスが解決できない）。

## 残りの差し替え項目

```bash
grep -rn 'TODO' --include='*.html' .
```

- サイト名: 日本語 `そーにゃ・ひなこふしか` / 英語 `Sofia Hinakovska`。変更するときは全 HTML のヘッダ・`<title>`・フッタと `404.html` を一括置換する。
- 追加リンク（GitHub・Google Scholar など）: `links/index.html` と `en/links/index.html`

## 連絡先（メールアドレス）

アドレスは HTML・`site.js` には書かず、連絡先ページ専用の `assets/js/contact.js` に XOR でマスクした数値列として持つ。

- ページには伏せ字（`**********@*******.***`）だけを表示し、「メールアドレスを表示する」ボタンを押したときに初めてアドレスを組み立てる。スクリプトからの擬似クリック（`isTrusted` が偽）では表示しない。表示後に `mailto:` リンクとコピーボタンが出る。
- 連絡先ページには `noindex` を付け、`sitemap.xml` にも載せていない（`robots.txt` では拒否していない。拒否すると `noindex` が読まれない）。ページを追加したら `sitemap.xml` も更新する。
- アドレスを変えるときは、次の Python で `USER`（@ の前）と `HOST`（@ の後）を作り、`contact.js` の配列を差し替える。

```python
K = [0x5a, 0x13, 0x7c, 0x21, 0x6e]   # contact.js の KEY と同じ値
enc = lambda t: ', '.join('0x%02x' % (ord(c) ^ K[i % len(K)]) for i, c in enumerate(t))
print(enc('yourname'))      # USER
print(enc('example.com'))   # HOST
```

- 限界: マスクはパターン照合による収集への対策で、JavaScript を実行して人間のようにクリックするボットや、人間による収集は防げない。受信側のスパムフィルタ・公開専用のエイリアスと併用すること。
- 注意: 過去のコミットにアドレスが含まれている（`git log -S` で確認できる）。公開リポジトリでは、履歴は公開されていると考えること。

## 論文・プレプリントを追加するとき

現在は持っていないため、ページとナビを置いていない。必要になったら `publications/index.html` と `en/publications/index.html` を既存ページ（例: `links/`）から複製し、全ページの `<nav>` に追加する。項目の書式例:

```html
<ol class="pubs" reversed>
  <li>
    <span class="authors">著者名</span>,
    <cite>タイトル</cite>,
    <span class="venue">雑誌名 巻(号), 年, pp. x&ndash;y</span>.
    <a href="https://arxiv.org/abs/XXXX.XXXXX">arXiv:XXXX.XXXXX</a>
  </li>
</ol>
```

## 数式（MathJax）

- 本文に `$…$`、`$$…$$`、`\(…\)`、`\[…\]` があるページでだけ `assets/js/math.js` が MathJax 4.1.3 を読み込む。
- 集合論用のマクロ（`\R`, `\forces`, `\restriction`, `\dom`, `\ran`, `\cf`, `\Ord` など）は `math.js` の `macros` に定義している。
- MathJax を更新するときは、`math.js` の URL のバージョンと `integrity`（SRI）を対で更新する。

```bash
npm pack mathjax@<version> && tar xzf mathjax-<version>.tgz
openssl dgst -sha384 -binary package/tex-chtml.js | openssl base64 -A   # integrity は "sha384-" + この出力
```

## 数学ノート（PDF）の追加

1. PDF を `notes/pdf/` に置く。
2. `notes/index.html` と `en/notes/index.html` の `<li class="note-card">` を複製し、題名・版の日付・ページ数・サイズ・アブストラクト（数式は `$…$` で書ける）を書き換える。新しいものを上に置く。
3. `news/index.html` と `en/news/index.html`（必要ならトップページの「最近の更新」）に記録する。

ライセンス: ノートの著作権は著者が保持し、公開は CC BY-NC-ND 4.0 とする（ノートのページと各カードに表記）。PDF の本体にも、同じ表記（著作権表示とライセンス）を入れておくこと。サイトのその他の部分（コード・文章）のライセンスは未定。

## ダークモード

OS の設定に自動で追従する。ヘッダのボタンで「自動 → ライト → ダーク」を切り替えられ、選択は `localStorage` に保存される。配色は `assets/css/style.css` の冒頭の CSS 変数で定義している（ライトは `#ea5532` 系、ダークは青〜緑系。`--accent` と `--accent2` は装飾用で、文字のリンク色は `--link`）。

## 公開

`main` ブランチを GitHub Pages の公開元にする（Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`）。ライセンスは未定。

## ファビコンの再生成

元画像（`assets/favicon-source-64.png`）から、Pillow で次のように作る。

```python
from PIL import Image
src = Image.open('assets/favicon-source-64.png').convert('RGBA')
src.save('favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48)])
src.resize((192, 192), Image.NEAREST).save('icon-192.png')            # 3 倍の最近傍補間（ドットを保つ）
src.resize((512, 512), Image.NEAREST).resize((180, 180), Image.LANCZOS).convert('RGB').save('apple-touch-icon.png')
```
