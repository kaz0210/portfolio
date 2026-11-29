/*
  作品データ（ここだけ書き換えればサイト全体が更新されます）

  書き方
  - 空の "" や [] は、サイト上では「未記入」と表示されます。
  - kind: "original" は自分で作ったもの、"improvement" は既存のものへの改良です。
  - このファイルは GitHub で公開されます。見せたくない作品は data/works.private.js に書いてください
    （そちらは .gitignore で除外され、自分の PC で開いたときだけ表示されます）。
  - log は「いつ何をしたか」、decisions は「なぜそうしたか」の記録です。細部を忘れないための欄です。
  - 日付は "2026-11" や "2026-11-29" の形で書きます。

  2026-11-29 下書き：各プロジェクトの PROGRESS.md・台帳・説明書を読んで Claude が書いた。
  書いてあることは記録から読み取れた事実だけ。「結果」や時期など、記録にないものは空のまま。
  公開する前に、本人が読んで直すこと。
*/
window.SITE = {
  name: "名前",
  tagline: "作ったものの記録",
  about: "",
  contacts: [
    // { label: "GitHub", url: "https://github.com/..." },
  ],
};

window.WORKS = [
  {
    id: "academic-hub",
    title: "Academic Hub",
    kind: "original",
    public: true,
    period: "",
    status: "開発中（本番で毎日使用）",
    oneLiner: "問題集を取り込み、解き、1問ごとの時間を計り、分析する学習アプリ。中心は SPI。",
    tags: ["学習", "ローカルアプリ", "SPI"],
    summary: {
      problem: "",
      did: "PCの中だけで動くブラウザのアプリとして作った。解く画面は1つの汎用の解答エンジンにまとめ、問題は Knowledge Hub で原本から作った照合済みのパッケージを受け取る形にした。毎日使う「本番」と開発を分け、本番を更新するときは事前の資料・承認・更新前後の照合という手順を踏む。",
      result: "",
    },
    tech: ["Python（ローカルサーバー）", "HTML / CSS / JavaScript", "Git", "自動試験 71 項目（ブラウザ試験を含む）", "Claude Code"],
    links: [],
    images: [],
    log: [
      { date: "2026-10-13", text: "v3.5.19 の TEST 版。Notion・Google Drive との連携は TEST 用で、本番の Notion には書き込まない形。" },
      { date: "2026-10-27", text: "v1.0 の範囲を「取り込む・解く・時間・分析」に絞り、中心を SPI に決めた。" },
      { date: "2026-11-11", text: "実機での受け入れ試験を1回実施。" },
      { date: "2026-11-12", text: "実物の SPI の単元を AH で承認して解き、一巡を確認。本番を更新。" },
      { date: "2026-11-13", text: "画面の改善をまとめて実施（UI の一括委任）。試験 71/0/0。" },
      { date: "2026-11-15", text: "本番を更新し、更新前後の照合で一致を確認。" },
      { date: "2026-11-26", text: "ホーム画面と解答エンジンの改善（段階3）を実装。試験 71/0/0、作成者以外の確認に合格。本番への反映は承認待ち。" },
    ],
    decisions: [
      { date: "2026-10-21", decision: "Drive は台帳の整理だけ、Notion は追加型・手動にし、v1.0 を優先する。", reason: "" },
      { date: "2026-10-24", decision: "PDF からの問題づくりは Knowledge Hub に任せ、AH は問題パッケージを受け取るだけにする。", reason: "" },
      { date: "2026-10-27", decision: "v1.0 は「取り込む・解く・時間・分析」、中心は SPI。", reason: "" },
      { date: "2026-11-11", decision: "解く画面は汎用の解答エンジン1つにする。", reason: "" },
      { date: "2026-11-11", decision: "AI（Claude Code）に任せる範囲を決め、決まりの変更・本番の変更・学習データ・予定外のことは必ず止めて聞く形にした。", reason: "" },
    ],
  },
  {
    id: "knowledge-hub",
    title: "Knowledge Hub",
    kind: "original",
    public: true,
    period: "2026-10 –",
    status: "運用中",
    oneLiner: "文献・学習メモ・技術資料などを、原本を守ったまま1か所にまとめる個人用の知識管理環境。",
    tags: ["知識管理", "文献管理", "AI 連携"],
    summary: {
      problem: "",
      did: "Zotero の文献を Obsidian のノートに同期し、NotebookLM の分析結果を Markdown のノートに変換する流れを作った。原本は書き換えない・AI が作ったものは別の場所に置く・原文と照合するまで正しいと扱わない、の3つを原則にした。あわせて、原本の PDF から出所つきの問題パッケージを作り、Academic Hub に渡す流れも作った。",
      result: "",
    },
    tech: ["Zotero", "Obsidian", "NotebookLM", "Claude Code（Skill）", "自動バックアップ（毎日）", "SHA-256 による照合"],
    links: [],
    images: [],
    log: [
      { date: "2026-10-24", text: "v1.0 の初期構築と、自動バックアップの登録まで完了。" },
      { date: "2026-11-11", text: "SPI 非言語の目録を作り、単元5 の問題パッケージ（5問）を作って AH に渡した。" },
      { date: "2026-11-12", text: "単元5 を v2（12問）に作り直して AH に渡し、渡した先のファイルの一致を確認。" },
      { date: "2026-11-15", text: "単元5 v2 が AH で承認された。次の単元6 を決めた。" },
    ],
    decisions: [
      { date: "2026-11-11", decision: "KH は AH と紐づけるが、依存はさせない。", reason: "" },
    ],
  },
  {
    id: "research-hub",
    title: "Research Hub",
    kind: "original",
    public: true,
    period: "2026-11-15 –",
    status: "本番で運用中",
    oneLiner: "仮説・文献・実験・データ・論文を固定の ID でつなぎ、「どの主張がどの根拠に基づくか」をすぐたどれる研究支援ツール。",
    tags: ["研究支援", "ローカルアプリ", "データ管理"],
    summary: {
      problem: "",
      did: "PCの中だけで動く研究用のワークスペースを、Phase 0〜4 の段階に分けて作った。研究テーマ・仮説・文献・ノート・判断の履歴・論文の章節・実験の試料と測定・データ解析を、プロジェクトの記号つきの ID でつないだ。原本の PDF と生データは書き換えず、SHA-256 で同一性を確かめる。外部の AI とはファイルで受け渡しし、AI が作ったものは「人が未確認の下書き」として区別する。",
      result: "2日間で 23 コミット、単体試験 372 件。本番へ移す前に使い捨てのフォルダでリハーサルし、受け入れ条件 10 項目を確認してから本番に切り替えた。",
    },
    tech: ["Python（標準ライブラリ、http.server）", "SQLite（スキーマ v7）", "unittest", "SHA-256", "Git", "Claude Code"],
    links: [],
    images: [],
    log: [
      { date: "2026-11-15", text: "リポジトリを作り、環境の切り替え・データベースの設計・ID の採番から始めた。" },
      { date: "2026-11-15", text: "Phase 1：プロジェクト管理、文献と根拠の管理、外部 AI との受け渡し。" },
      { date: "2026-11-16", text: "Phase 2・3：判断の履歴、リサーチマップ、論文の章節エディタ、実験記録、データ解析、Knowledge Hub からの取り込み。" },
      { date: "2026-11-16", text: "Phase 4：本番移行のリハーサル → 本番への切り替えと最初の運用。起動・バックアップ用のショートカットを追加。" },
    ],
    decisions: [
      { date: "2026-11", decision: "変更を「重要（A）」と「通常（B）」に分け、A は実装前に計画と受け入れ条件を承認し、別の視点で確認して記録を残す。", reason: "" },
      { date: "2026-11", decision: "Obsidian や NotebookLM との自動同期、クラウド同期、アプリへの LLM の組み込みはしない。", reason: "" },
    ],
  },
  {
    id: "unity-desk-character",
    title: "立体ディスプレイで動くデスクトップキャラクター",
    kind: "original",
    public: true,
    period: "2026-11 –",
    status: "制作中",
    oneLiner: "3Dモデルを Unity に取り込み、裸眼で立体に見えるディスプレイの中で動かすデスクトップ用のプロジェクト。",
    tags: ["3D", "Unity", "立体ディスプレイ"],
    summary: {
      problem: "",
      did: "MMD のモデルを Blender で変換して Unity に取り込み、見た目・表情・動きを設定した。手順を自分用のガイド（導入・変換・取り込み・シェーダー・着せ替え）にまとめた。動きを自然にする方法や、ディスプレイの制約を踏まえた演出のアイデアも整理した。",
      result: "",
    },
    tech: ["Unity", "Blender（PMX → FBX）", "空間再現ディスプレイ（ELF-SR2）"],
    links: [],
    images: [],
    log: [
      { date: "2026-11-04", text: "今後のアイデア（動きの自然さ、キャラの入れ替え演出、画面に近づく動き など）を Q&A にまとめた。" },
      { date: "2026-11-26", text: "着せ替え・水着の着替え・全衣装のガイドを追加。" },
    ],
    decisions: [],
    // 注意：使っている 3D モデルは他の人が作ったもの。画面を載せる前に、各モデルの利用規約を確かめる。
  },
  {
    id: "academic-slide-style",
    title: "Academic Slide Style",
    kind: "original",
    public: true,
    period: "2026-10 –",
    status: "v0.3",
    oneLiner: "学術発表のスライドを、決まったデザインの型で作るための規格と、Claude 用のスキル。",
    tags: ["スライド", "デザイン規格", "AI スキル"],
    summary: {
      problem: "",
      did: "参考にしたスライドの色・書体・配置を調べて、デザインの仕様と汎用のテンプレート（表紙・目次・2列の比較・3枚のカード・図解と解説 など）にまとめた。原本の本文・図表・個人情報は使わない決まりにした。完成した PowerPoint にあとからアニメーションを付けるスキル（pptx-animation）も作った。",
      result: "",
    },
    tech: ["PowerPoint（.pptx）", "Python", "Claude Code（Skill）"],
    links: [],
    images: [],
    log: [
      { date: "2026-10-21", text: "デザイン仕様のドラフト v0.1 を作った。" },
    ],
    decisions: [
      { date: "2026-10-21", decision: "参考にした原本はデザインの参照だけに使い、本文・固有の図表・写真・個人情報は持ち込まない。", reason: "" },
    ],
  },
  // 非公開の作品は data/works.private.js に書く。そのファイルは GitHub に上げない。
];
