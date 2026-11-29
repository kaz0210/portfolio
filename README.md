# ポートフォリオ

自分で作ったもの・手を入れたものの記録です。HTML・CSS・JavaScript だけで動く静的サイトで、ビルドは要りません。

## 見る
- 自分の PC：`index.html` をダブルクリック
- 公開版：GitHub Pages（設定は下の「公開する」）

## 作品を足す・直す
書き換えるのは `data/works.js` だけです。一覧と作品ページの両方に反映されます。

| ファイル | 中身 | GitHub に上がるか |
|---|---|---|
| `data/works.js` | 公開してよい作品 | 上がる |
| `data/works.private.js` | 見せたくない作品（自分の PC でだけ表示） | 上がらない（`.gitignore`） |

空の欄（`""` や `[]`）は、サイトで「未記入」と表示されます。

## 公開する（GitHub Pages）
1. GitHub で新しいリポジトリを作る（例：`portfolio`。Public にする）。
2. このフォルダを push する。
   ```
   git remote add origin https://github.com/<ユーザー名>/portfolio.git
   git push -u origin main
   ```
3. リポジトリの **Settings → Pages** で、Source を「Deploy from a branch」、Branch を `main` / `/ (root)` にして保存する。
4. 数分後に `https://<ユーザー名>.github.io/portfolio/` で見られる。

更新するときは、`data/works.js` を直して commit・push するだけです。

## 公開する前に確かめること
- `data/works.js` の `name`（いまは「名前」のまま）と自己紹介・連絡先。
- 各作品の文章（下書きは記録から書いたもので、本人の確認がまだ）。
- 画面の画像に、個人の情報・他人の作品・利用規約で公開できないものが写っていないか。
- 他人が作った 3D モデルやソフトを載せる場合は、その利用規約。

## ファイル
| パス | 役割 |
|---|---|
| `index.html` | トップ（作品一覧・改良・自己紹介） |
| `work.html` | 作品ごとのページ（`work.html?id=作品のid`） |
| `css/style.css` | デザイン（Gemini の案をもとにしたもの） |
| `js/app.js` | データから一覧とページを組み立てる |
| `.nojekyll` | GitHub Pages にファイルをそのまま配らせる |
