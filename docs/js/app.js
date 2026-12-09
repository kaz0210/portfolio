/* 作品データ（data/works.js）から一覧と作品ページを組み立てる。
   文字は必ず textContent で入れ、innerHTML は使わない。 */
(function () {
  "use strict";

  var EMPTY = "未記入";
  // 「確かめられる記録」の前置き。作品ごとに evidenceIntro を書けば、そちらを出す
  var EVIDENCE_INTRO = "上に書いたことは、次の記録で確かめられます。";
  var SITE = window.SITE || {};
  // 非公開の作品（data/works.private.js）は、ファイルがあるときだけ足す
  var WORKS = (window.WORKS || []).concat(window.PRIVATE_WORKS || []);

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") node.textContent = attrs[k];
        else if (k === "class") node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function isEmpty(v) {
    return v == null || v === "" || (Array.isArray(v) && v.length === 0);
  }

  function textOrEmpty(tag, value, cls) {
    return isEmpty(value)
      ? el(tag, { class: ((cls || "") + " empty").trim(), text: EMPTY })
      : el(tag, { class: cls || "", text: value });
  }

  function safeUrl(url) {
    return /^(https?:|mailto:|\.{0,2}\/|[\w-]+\.html|images\/|evidence\/)/i.test(url) ? url : "#";
  }

  // log・decisions を日付の古い順に並べる（"2026-11" と "2026-11-29" が混ざっても文字の順で比べられる）。
  // 同じ日付どうしは、書いた順のまま
  function byDate(items) {
    return items
      .map(function (item, i) { return { item: item, i: i }; })
      .sort(function (a, b) {
        var da = a.item.date || "", db = b.item.date || "";
        return da < db ? -1 : da > db ? 1 : a.i - b.i;
      })
      .map(function (x) { return x.item; });
  }

  function fillSite() {
    document.querySelectorAll("[data-site]").forEach(function (n) {
      var v = SITE[n.getAttribute("data-site")];
      if (!isEmpty(v)) n.textContent = v;
    });
  }

  /* ---------- 一覧 ---------- */

  function workRow(w) {
    // 準備中の作品は、時期が空でも「未記入」を出さない
    var period = w.period || (w.comingSoon ? "" : "時期 未記入");
    var meta = el("p", { class: "row-meta" }, [
      period ? el("span", { text: period }) : null,
    ]);
    var tags = el("ul", { class: "tags", "aria-label": "使った技術・分野" },
      (w.tags || []).map(function (t) { return el("li", { text: t }); }));

    // 一覧では「困りごと → 解決」を出す。書いていない作品は一言の説明を出す
    var desc = (w.issue && w.solution)
      ? el("p", { class: "row-desc" }, [
          el("span", { class: "issue", text: w.issue }),
          el("span", { class: "solution", text: w.solution }),
        ])
      : textOrEmpty("p", w.oneLiner, "row-desc");
    // サムネイルは作品ごとの図柄（works.js の thumb）。ない作品は文字だけで並ぶ
    // 図柄は SVG の中で動く。動きを減らす設定の人には #still を付けて、止まった絵で出す
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var thumb = w.thumb
      ? el("img", { class: "row-thumb", src: safeUrl(w.thumb) + (still ? "#still" : ""), alt: "", loading: "lazy" })
      : null;
    var link = el("a", { class: thumb ? "row-link has-thumb" : "row-link", href: "work.html?id=" + encodeURIComponent(w.id) }, [
      el("div", { class: "row-text" }, [el("h3", { class: "row-title", text: w.title }), desc]),
      thumb,
    ]);
    return el("li", { class: "work-row" }, [meta, link, w.tags && w.tags.length ? tags : null]);
  }

  function renderList(listId, countId, items) {
    var list = document.getElementById(listId);
    items.forEach(function (w) { list.appendChild(workRow(w)); });
    document.getElementById(countId).textContent = items.length ? String(items.length) : "";
    if (!items.length) {
      list.appendChild(el("li", { class: "work-row empty", text: "まだありません" }));
    }
  }

  function renderIndex() {
    fillSite();
    var shown = WORKS.filter(function (w) { return w.public !== false; });
    renderList("work-list", "works-count", shown.filter(function (w) { return w.kind !== "improvement"; }));
    var improvements = shown.filter(function (w) { return w.kind === "improvement"; });
    if (improvements.length) {
      renderList("imp-list", "imp-count", improvements);
    } else {
      // 公開版で「改良」が0件のときは、節ごと隠す
      document.getElementById("improvements").hidden = true;
      document.getElementById("nav-improvements").hidden = true;
    }

    var about = document.getElementById("about-text");
    if (isEmpty(SITE.about)) { about.textContent = EMPTY; about.classList.add("empty"); }
    else about.textContent = SITE.about;

    var contacts = document.getElementById("contacts");
    (SITE.contacts || []).forEach(function (c) {
      contacts.appendChild(el("li", {}, [el("a", { href: safeUrl(c.url), text: c.label })]));
    });
  }

  /* ---------- 画面の拡大表示 ----------
     画像はリンクで包んであるので、JavaScript がなくても画像そのものが開く。
     dialog が使えるブラウザでは、ページを離れずに元の大きさで見せる。 */

  var zoomDialog = null;

  function getZoomDialog() {
    if (zoomDialog) return zoomDialog;
    var img = el("img", { class: "zoom-img", alt: "" });
    var close = el("button", { type: "button", class: "zoom-close", text: "閉じる" });
    zoomDialog = el("dialog", { class: "zoom", "aria-label": "拡大した画面" }, [
      el("div", { class: "zoom-bar" }, [
        el("p", { class: "zoom-hint", text: "元の大きさで表示しています。はみ出した分はスクロールで見られます" }),
        close,
      ]),
      el("div", { class: "zoom-body" }, [img]),
    ]);
    close.addEventListener("click", function () { zoomDialog.close(); });
    // 画像の外側（暗いところ）を押しても閉じる
    zoomDialog.addEventListener("click", function (e) {
      if (e.target === zoomDialog) zoomDialog.close();
    });
    document.body.appendChild(zoomDialog);
    return zoomDialog;
  }

  function openZoom(e) {
    if (typeof HTMLDialogElement !== "function") return; // 古いブラウザは画像そのものを開く
    e.preventDefault();
    var src = e.currentTarget.querySelector("img");
    var dialog = getZoomDialog();
    var img = dialog.querySelector(".zoom-img");
    img.src = src.src;
    img.alt = src.alt;
    dialog.showModal();
    dialog.querySelector(".zoom-body").scrollTo(0, 0);
  }

  function shot(img, i) {
    var src = safeUrl(img.src);
    var link = el("a", { class: "shot-zoom", href: src }, [
      el("img", { src: src, alt: img.alt || "", loading: i === 0 ? "eager" : "lazy" }),
      el("span", { class: "shot-zoom-label", text: "タップで拡大" }),
    ]);
    link.addEventListener("click", openZoom);
    return el("figure", { class: "shot" }, [
      link,
      img.caption ? el("figcaption", { text: img.caption }) : null,
    ]);
  }

  /* ---------- 作品ページ ---------- */

  function section(title, body) {
    return el("section", { class: "work-section" }, [el("h2", { class: "section-title", text: title })].concat(body));
  }

  // 時期・状態・技術。準備中の作品では、空の欄は出さない
  function facts(w) {
    var rows = [["時期", w.period], ["状態", w.status], ["技術", (w.tech || []).join("、")]];
    var out = [];
    rows.forEach(function (r) {
      if (w.comingSoon && isEmpty(r[1])) return;
      out.push(el("dt", { text: r[0] }), textOrEmpty("dd", r[1]));
    });
    return out;
  }

  function featuresSection(features) {
    return section("できること", [
      el("ul", { class: "bullets features" }, features.map(function (f) { return el("li", { text: f }); })),
    ]);
  }

  // 読み終えたあとに一覧へ戻れるように
  function backLink() {
    return el("p", { class: "work-back" }, [
      el("a", { href: "index.html#works", text: "← 作品一覧へ戻る" }),
    ]);
  }

  function renderWork() {
    fillSite();
    var id = new URLSearchParams(location.search).get("id");
    var w = WORKS.filter(function (x) { return x.id === id; })[0];
    var root = document.getElementById("work");

    if (!w) {
      root.appendChild(el("h1", { text: "作品が見つかりません" }));
      root.appendChild(el("p", {}, [el("a", { href: "index.html", text: "一覧へ戻る" })]));
      return;
    }

    document.title = w.title + " | " + (SITE.name || "ポートフォリオ");

    root.appendChild(el("header", { class: "work-head" }, [
      el("p", { class: "eyebrow", text: w.kind === "improvement" ? "改良・貢献" : "作品" }),
      el("h1", { text: w.title }),
      textOrEmpty("p", w.oneLiner, "lead"),
      el("dl", { class: "facts" }, facts(w)),
    ]));

    // 準備中の作品は、決まっていることだけを出して終える（空の欄に「未記入」を並べない）
    if (w.comingSoon) {
      root.appendChild(section("このページについて", [el("p", { class: "prose", text: w.comingSoon })]));
      if (!isEmpty(w.features)) root.appendChild(featuresSection(w.features));
      root.appendChild(backLink());
      return;
    }

    if (w.kind === "improvement") {
      var cr = w.credits || {};
      root.appendChild(section("元のものと自分の担当", [
        el("dl", { class: "pairs" }, [
          el("dt", { text: "元のソフト・作者" }), textOrEmpty("dd", cr.original),
        ]),
        el("h3", { text: "自分が変えたところ" }),
        isEmpty(cr.changes) ? el("p", { class: "empty", text: EMPTY })
          : el("ul", { class: "bullets" }, cr.changes.map(function (c) { return el("li", { text: c }); })),
      ]));
    }

    var s = w.summary || {};
    root.appendChild(section("困りごとと解決", [
      el("dl", { class: "pairs" }, [
        el("dt", { text: "困っていたこと" }), textOrEmpty("dd", s.problem),
        el("dt", { text: "仕組みでどう解決したか" }), textOrEmpty("dd", s.did),
        el("dt", { text: "どうなったか" }), textOrEmpty("dd", s.result),
      ]),
    ]));

    if (!isEmpty(w.features)) root.appendChild(featuresSection(w.features));

    if (!isEmpty(w.images)) {
      root.appendChild(section("画面", w.images.map(shot)));
    }

    if (!isEmpty(w.evidence)) {
      root.appendChild(section("確かめられる記録", [
        el("p", { class: "note", text: w.evidenceIntro || EVIDENCE_INTRO }),
        el("ul", { class: "bullets" }, w.evidence.map(function (e) {
          return el("li", {}, [
            el("a", { href: safeUrl(e.url), text: e.label }),
            e.note ? el("span", { class: "evidence-note", text: "　" + e.note }) : null,
          ]);
        })),
      ]));
    }

    root.appendChild(section("記録", [
      el("p", { class: "note", text: "いつ何をしたか。細部を忘れないための欄です。" }),
      isEmpty(w.log) ? el("p", { class: "empty", text: EMPTY })
        : el("ol", { class: "timeline" }, byDate(w.log).map(function (e) {
            return el("li", {}, [el("time", { text: e.date || "" }), el("p", { text: e.text || "" })]);
          })),
    ]));

    root.appendChild(section("判断とその理由", [
      isEmpty(w.decisions) ? el("p", { class: "empty", text: EMPTY })
        : el("ol", { class: "decisions" }, byDate(w.decisions).map(function (d) {
            return el("li", {}, [
              el("p", { class: "decision" }, [d.date ? el("time", { text: d.date }) : null, d.decision || ""]),
              textOrEmpty("p", d.reason ? "理由：" + d.reason : "", "reason"),
            ]);
          })),
    ]));

    if (!isEmpty(w.links)) {
      root.appendChild(section("リンク", [
        el("ul", { class: "bullets" }, w.links.map(function (l) {
          return el("li", {}, [el("a", { href: safeUrl(l.url), text: l.label })]);
        })),
      ]));
    }

    root.appendChild(backLink());
  }

  window.Portfolio = { renderIndex: renderIndex, renderWork: renderWork };
})();
