# ポートフォリオ（kaz の道具箱）

自分で作ったもの・手を入れたものの記録です。HTML・CSS・JavaScript だけで動く静的サイトで、ビルドは要りません。

## フォルダの分け方
| フォルダ | 中身 | GitHub に上がるか | サイトとして公開されるか |
|---|---|---|---|
| `docs/` | 公開するサイトそのもの | 上がる | される（GitHub Pages の公開元） |
| `private/` | 見せたくない作品のデータ、以前のデザインの控え | 上がらない（`.gitignore`） | されない |
| `_review/` | 確認用のスクショ・テストを走らせた作業フォルダ | 上がらない（`.gitignore`） | されない |
| `README.md`・`LICENSE.md` | この説明と利用条件 | 上がる | されない |

公開されるのは `docs/` の中だけです。`docs/` の外に置いたものは、サイトには出ません。

## 見る
- 自分の PC：`docs/index.html` をダブルクリック（`private/` の作品も表示されます）
- 公開版：GitHub Pages（設定は下の「公開する」）。`private/` の作品は出ません。

## 作品を足す・直す
書き換えるのは `docs/data/works.js` だけです。一覧と作品ページの両方に反映されます。
見せたくない作品は `private/works.private.js` に書きます。

空の欄（`""` や `[]`）は、サイトで「未記入」と表示されます。

## 公開する（GitHub Pages）
1. GitHub で新しいリポジトリを作る（例：`portfolio`。Public にする）。
2. このフォルダを push する。
   ```
   git remote add origin https://github.com/<ユーザー名>/portfolio.git
   git push -u origin main
   ```
3. リポジトリの **Settings → Pages** で、Source を「Deploy from a branch」、Branch を `main` / `/docs` にして保存する。
4. 数分後に `https://<ユーザー名>.github.io/portfolio/` で見られる。

## ファイル（docs の中）
| パス | 役割 |
|---|---|
| `docs/index.html` | トップ（作品一覧・改良・自己紹介） |
| `docs/work.html` | 作品ごとのページ（`work.html?id=作品のid`） |
| `docs/data/works.js` | 公開する作品のデータ |
| `docs/images/` | 作品ページの画面の写し（すべてデモ用・ダミーのデータで撮ったもの） |
| `docs/evidence/` | テストの実行記録と、コミット数などの数え方 |
| `docs/css/style.css` | デザイン（Gemini の案をもとにしたもの） |
| `docs/js/app.js` | データから一覧とページを組み立てる |
| `docs/.nojekyll` | GitHub Pages にファイルをそのまま配らせる |
