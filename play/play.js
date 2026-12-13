// Couple vs couple swipe challenge. Links: /play/#CODE (challenge a couple),
// /play/#CODE.TOKEN (your couple's page), /play/#CODE.TOKEN.b (your partner's turn).
(() => {
  "use strict";
  const API = "https://loiilajkdcexsfjhoexz.supabase.co/functions/v1/challenge";
  const HOME = location.origin + "/play/";
  const IOS = "https://apps.apple.com/us/app/twoodle-couples-widgets/id6789469881?ct=challenge";
  const ANDROID = "https://play.google.com/store/apps/details?id=app.rork.nvhca9qbywihzi01pvnox&referrer=utm_source%3Dchallenge";
  const app = document.getElementById("app");
  let timer = null;

  // ---------- helpers ----------
  const h = (tag, props, ...kids) => {
    const el = Object.assign(document.createElement(tag), props || {});
    el.append(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false));
    return el;
  };
  const show = (...nodes) => { app.replaceChildren(...nodes.filter(Boolean)); window.scrollTo(0, 0); };
  const button = (label, onclick, cls = "") => h("button", { type: "button", className: "big " + cls, textContent: label, onclick });
  const store = {
    get: (k) => { try { return localStorage.getItem("play:" + k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem("play:" + k, v); } catch { /* private mode */ } },
  };
  async function api(body) {
    const res = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || "server"), { code: data.error || "server" });
    return data;
  }
  // Anonymous counts only: no names, codes or answers. One random id per browser.
  function track(event, props) {
    let id = store.get("aid");
    if (!id) { id = crypto.randomUUID(); store.set("aid", id); }
    fetch("https://us.i.posthog.com/i/v0/e/", {
      method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: "phc_n8VRzTBTHy5SeVntrFxjPRWhaKUt2RoyEtHz4h5e2AQs", event, distinct_id: id,
        properties: { $process_person_profile: false, platform: "web", ...props } }),
    }).catch(() => {});
  }
  const deckFor = (id, items) => {
    const d = window.DECKS.find((x) => x[0] === id);
    const emoji = new Map(d ? d[3] : []);
    return {
      id, title: d ? d[1] : "Surprise deck", emoji: d ? d[2] : "💞",
      items: (items || d[3].map((x) => x[0])).map((name) => ({ name, emoji: emoji.get(name) || "💞" })),
    };
  };
  const randomDeck = (not) => {
    const pool = window.DECKS.filter((d) => d[0] !== not);
    return deckFor(pool[Math.floor(Math.random() * pool.length)][0]);
  };
  const go = (hash) => { history.replaceState(null, "", HOME + "#" + hash); route(); };

  // ---------- swiping ----------
  function swipe(deck, intro, done) {
    const answers = {};
    let i = 0;
    const count = h("p");
    const stage = h("div", { className: "stage" });
    const decide = (yes) => {
      if (i >= deck.items.length) return;
      const card = stage.lastElementChild;
      answers[deck.items[i++].name] = yes;
      card.classList.add("go");
      card.style.transform = `translateX(${yes ? 130 : -130}%) rotate(${yes ? 18 : -18}deg)`;
      card.style.opacity = "0";
      setTimeout(() => (i < deck.items.length ? draw() : done(answers)), 200);
    };
    function card(item, under) {
      const yes = h("span", { className: "stamp yes", textContent: "YES" });
      const no = h("span", { className: "stamp no", textContent: "NOPE" });
      const el = h("div", { className: "card" + (under ? " under" : "") },
        h("div", { className: "e", textContent: item.emoji }), h("div", { className: "t", textContent: item.name }), yes, no);
      if (under) return el;
      let start = null, dx = 0;
      el.onpointerdown = (e) => { start = e.clientX; el.setPointerCapture(e.pointerId); el.classList.remove("go"); };
      el.onpointermove = (e) => {
        if (start === null) return;
        dx = e.clientX - start;
        el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
        yes.style.opacity = dx > 30 ? 1 : 0;
        no.style.opacity = dx < -30 ? 1 : 0;
      };
      el.onpointerup = el.onpointercancel = () => {
        if (start === null) return;
        start = null;
        if (Math.abs(dx) > 90) decide(dx > 0);
        else { el.classList.add("go"); el.style.transform = ""; yes.style.opacity = no.style.opacity = 0; }
        dx = 0;
      };
      return el;
    }
    function draw() {
      count.textContent = `${i + 1} of ${deck.items.length}`;
      const next = deck.items[i + 1];
      stage.replaceChildren(...[next && card(next, true), card(deck.items[i], false)].filter(Boolean));
    }
    draw();
    document.onkeydown = (e) => { if (e.key === "ArrowRight") decide(true); if (e.key === "ArrowLeft") decide(false); };
    show(...intro, h("span", { className: "tag", textContent: `${deck.emoji} ${deck.title}` }), count, stage,
      h("div", { className: "row" },
        h("button", { type: "button", className: "round no", textContent: "✕", ariaLabel: "Nope", onclick: () => decide(false) }),
        h("button", { type: "button", className: "round yes", textContent: "♥", ariaLabel: "Yes", onclick: () => decide(true) })),
      h("p", { textContent: "Right for yes. Left for nope." }));
  }

  // Sends one partner's swipes, with a retry so a bad connection doesn't lose them.
  async function submit(body, then) {
    document.onkeydown = null;
    show(h("h1", { textContent: "Saving…" }));
    try {
      const v = await api({ action: "play", ...body });
      // A guest couple has finished once both partners have swiped.
      if (v.me && !v.me.is_host && v.me.done) track("challenge_friend_finished");
      store.set(v.code, v.token);
      then(v);
    } catch (e) {
      if (e.code === "expired") return message("This challenge expired", "Start a fresh one and send it back.");
      if (e.code === "already_played") return go(`${body.code}.${body.token}`);
      if (e.code === "full") return message("This one's full", "Too many couples took it. Start your own.");
      show(h("h1", { textContent: "That didn't send" }), h("p", { textContent: "Check your connection and try again." }),
        button("Try again", () => submit(body, then), "pink"));
    }
  }

  function message(title, text) {
    show(h("h1", { textContent: title }), h("p", { textContent: text }),
      button("Play a new round", () => { history.replaceState(null, "", HOME); route(); }, "pink"), stores("message"));
  }

  // ---------- sharing ----------
  async function share(btn, url, text, file) {
    const data = { text, url };
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      data.files = [file];
      data.text = `${text} ${url}`; // some apps drop `url` when a file is attached
      delete data.url;
    }
    if (navigator.share) {
      try { await navigator.share(data); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    const label = btn.textContent;
    try { await navigator.clipboard.writeText(`${text} ${url}`); btn.textContent = "Link copied ✓"; }
    catch { window.prompt("Copy this link", url); }
    setTimeout(() => { btn.textContent = label; }, 2000);
  }

  async function scoreCard(score, total, deck) {
    const font = (px) => `700 ${px}px Fredoka, ui-rounded, system-ui, sans-serif`;
    try { await document.fonts.load(font(60)); } catch { /* system font */ }
    const c = h("canvas", { width: 1080, height: 1350 });
    const g = c.getContext("2d");
    const ink = "#2a1030";
    const bg = g.createLinearGradient(0, 0, 500, 1350);
    bg.addColorStop(0, "#ffb3d9"); bg.addColorStop(0.55, "#dccfff"); bg.addColorStop(1, "#a9defa");
    g.fillStyle = bg; g.fillRect(0, 0, 1080, 1350);
    g.textAlign = "center";
    const text = (s, x, y, px, max = 960) => { g.fillStyle = ink; g.font = font(px); g.fillText(s, x, y, max); };
    // Rounded box with the site's hard drop shadow.
    const box = (x, y, w, ht, r, fill) => {
      const path = (dx) => { g.beginPath(); g.roundRect(x + dx, y + dx, w, ht, r); };
      path(12); g.fillStyle = ink; g.fill();
      path(0); g.fillStyle = fill; g.fill(); g.lineWidth = 7; g.strokeStyle = ink; g.stroke();
    };
    const tilted = (x, y, deg, draw) => { g.save(); g.translate(x, y); g.rotate(deg * Math.PI / 180); draw(); g.restore(); };
    const card = (item, x, y, deg) => tilted(x, y, deg, () => {
      box(-145, -215, 290, 430, 44, "#fff");
      text(item.emoji, 0, 35, 170);
      text(item.name, 0, 150, 40, 250);
    });
    const stamp = (word, x, y, deg, fill) => tilted(x, y, deg, () => { box(-95, -44, 190, 88, 20, fill); text(word, 0, 19, 54); });

    text("TWOODLE COUPLE CHALLENGE", 540, 90, 42);
    text("Are you two more", 540, 205, 100);
    text("in sync than us?", 540, 310, 100);
    card(deck.items[1], 212, 615, -9);
    card(deck.items[2], 868, 615, 9);
    card(deck.items[0], 540, 590, 0);
    stamp("NOPE", 170, 420, -14, "#dccfff");
    stamp("YES!", 910, 420, 14, "#ffb3d9");

    box(80, 850, 920, 245, 44, "#fff");
    text(`We matched ${score} of ${total}`, 540, 940, 68, 860);
    for (let i = 0; i < total; i++) text(i < score ? "💗" : "🤍", 540 + (i - (total - 1) / 2) * 130, 1050, 80);

    box(120, 1140, 840, 100, 50, "#ffe27a");
    text("You each swipe 5 cards. Beat us!", 540, 1206, 48, 780);
    text("No app needed  •  twoodle.app/play", 540, 1308, 42);
    return new Promise((ok) => c.toBlob((b) => ok(b && new File([b], "twoodle-challenge.png", { type: "image/png" })), "image/png"));
  }

  // Store buttons; the visitor's own phone goes first. Taps are counted.
  const stores = (place) => {
    const link = (os, href, textContent) => h("a", { className: "big white", href, textContent, onclick: () => track("store_tapped", { os, place }) });
    const ios = link("ios", IOS, "iPhone"), android = link("android", ANDROID, "Android");
    return h("div", { className: "stores" }, /android/i.test(navigator.userAgent) ? [android, ios] : [ios, android]);
  };

  // A small drawn phone: a doodle sitting on a partner's Home Screen.
  const phone = () => {
    const el = h("div", { className: "mini", role: "img", ariaLabel: "A doodle from your partner on a phone Home Screen" });
    el.innerHTML = '<div class="phone"><div class="time"><b>9:41</b></div><div class="widget">' +
      '<svg viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect width="100" height="100" fill="#fff7d6"/>' +
      '<path class="draw" pathLength="1" d="M50 78 C20 60 17 37 33 33 C42 31 48 36 50 42 C52 36 58 31 67 33 C83 37 80 60 50 78 Z" stroke="#ff4fa3" stroke-width="5"/>' +
      '<path class="draw two" pathLength="1" d="M20 88 q6 -9 12 0 t12 0 t12 0 t12 0" stroke="#2a1030" stroke-width="3.5"/></svg>' +
      '<span class="from">from your person</span></div><div class="dock"><i></i><i></i><i></i><i></i></div></div>';
    return el;
  };

  // ---------- screens ----------
  function handoff(code, token, deck) {
    const partnerUrl = `${HOME}#${code}.${token}.b`;
    const send = button("Send to my person 💌", () => share(send, partnerUrl, "Your turn! Swipe these 5 so we can see our score (no peeking at mine):"), "pink");
    show(h("h1", { textContent: "Done! Now your person 👀" }),
      h("p", { textContent: "Your picks stay hidden until they swipe too." }), send,
      button("They're right here, pass the phone", () => go(`${code}.${token}.b`), "white"),
      h("p", { textContent: "This page updates when they finish." }));
    wait(code, token, () => go(`${code}.${token}`), (v) => v.me.done, deck);
  }

  function wait(code, token, then, ready) {
    clearInterval(timer);
    timer = setInterval(async () => {
      if (document.hidden) return;
      try { const v = await api({ action: "view", code, token }); if (v.me && ready(v)) then(v); } catch { /* keep trying */ }
    }, 5000);
  }

  async function results(v, token) {
    const deck = deckFor(v.category, v.items);
    const total = deck.items.length;
    const mine = v.me.score;
    const file = await scoreCard(mine, total, deck);
    const nodes = [];

    if (!v.me.is_host && v.host && v.host.done) {
      const theirs = v.host.score;
      nodes.push(h("h1", { textContent: mine > theirs ? "You beat them! 🏆" : mine === theirs ? "Dead tie 🤝" : "They got you 😤" }),
        h("div", { className: "vs" },
          h("div", { className: "box" + (mine >= theirs ? " win" : "") }, h("b", { textContent: v.me.name || "You two" }), h("div", { className: "score", textContent: `${mine}/${total}` })),
          h("div", { className: "box" + (theirs >= mine ? " win" : "") }, h("b", { textContent: v.host.name || "Them" }), h("div", { className: "score", textContent: `${theirs}/${total}` }))));
    } else {
      nodes.push(h("h1", { textContent: mine === total ? "Total soulmates 💞" : mine >= 3 ? "Pretty in sync" : "Opposites attract? 😂" }),
        h("div", { className: "score", textContent: `${mine}/${total}` }),
        h("p", { textContent: `${deck.emoji} ${deck.title}` }));
    }
    if (v.me.matches && v.me.matches.length) {
      nodes.push(h("div", { className: "box chips" }, h("p", { textContent: "You matched on" }),
        deck.items.filter((i) => v.me.matches.includes(i.name)).map((i) => h("span", { textContent: `${i.emoji} ${i.name}` }))));
    }

    const name = h("input", { maxLength: 20, placeholder: "Your couple name (optional)", value: v.me.name || "", ariaLabel: "Couple name" });
    name.onchange = () => api({ action: "name", code: v.code, token, name: name.value }).catch(() => {});
    // A guest couple gets its own link (their score) so the challenge keeps travelling.
    // Fetched up front: phones only allow sharing straight from a tap.
    let link = v.me.is_host ? { code: v.code, token } : null;
    const getLink = () => api({ action: "fork", code: v.code, token }).then((f) => { link = f; store.set(f.code, f.token); });
    if (!link) getLink().catch(() => {});
    const challenge = button("Challenge a couple 🔥", async () => {
      if (!link) { challenge.disabled = true; try { await getLink(); } catch { /* retried next tap */ } challenge.disabled = false; if (!link) return; }
      if (name.value) api({ action: "name", code: link.code, token: link.token, name: name.value }).catch(() => {});
      share(challenge, `${HOME}#${link.code}`, `We matched ${mine}/${total} in this couples swipe game. You two swipe 5 cards each and try to beat us:`, file);
    }, "pink");
    nodes.push(name, challenge);
    nodes.push(h("div", { className: "box promo" }, phone(),
      h("div", null, h("b", { textContent: `You matched ${mine}/${total}. Keep it going.` }),
        h("p", { textContent: "Twoodle gives you two a daily swipe, a pet you raise together, and doodles on each other's Home Screen." })),
      !v.me.is_host && v.friend ? h("p", { className: "friend", textContent: `Got the app? Enter friend code ${v.code} under Rewards to thank the couple who sent you.` }) : null,
      stores("results")));

    if (v.others.length) {
      nodes.push(h("div", { className: "box" }, h("b", { textContent: v.me.is_host ? "Couples who took you on" : "Other couples" }),
        h("ul", { className: "list" }, v.others.map((o) => h("li", null, h("span", { textContent: o.name || "Mystery couple" }), h("span", { textContent: `${o.score}/${total}` }))))));
    }
    nodes.push(button("New round, new deck", () => { history.replaceState(null, "", `${HOME}?from=${v.code}&not=${v.category}`); route(); }));
    show(...nodes);
    // The host's page keeps watching for couples who take the challenge.
    if (v.me.is_host) {
      const seen = v.others.length;
      wait(v.code, token, (n) => { if (document.activeElement !== name) results(n, token); }, (n) => n.others.length > seen);
    }
  }

  // ---------- routing ----------
  async function route() {
    clearInterval(timer);
    document.onkeydown = null;
    let [code, token, side] = location.hash.slice(1).split(".");

    if (!code) {
      const q = new URLSearchParams(location.search);
      const deck = randomDeck(q.get("not"));
      return swipe(deck, [h("h1", { textContent: "How in sync are you two?" }), h("p", { textContent: "5 swipes each. Then challenge another couple." })],
        (answers) => submit({ side: "a", category: deck.id, items: deck.items.map((i) => i.name), answers, from: q.get("from") || undefined },
          (v) => { history.replaceState(null, "", `${HOME}#${v.code}.${v.token}`); handoff(v.code, v.token, deck); }));
    }

    token = token || store.get(code) || undefined;
    let v;
    try { v = await api({ action: "view", code, token }); }
    catch (e) {
      if (e.code === "not_found" || e.code === "bad_code") return message("That link doesn't work", "It may be mistyped or very old.");
      return show(h("h1", { textContent: "Can't load that" }), h("p", { textContent: "Check your connection." }), button("Try again", route, "pink"));
    }
    const deck = deckFor(v.category, v.items);
    // Someone who isn't part of this couple yet opened their challenge.
    if (!v.me) track("challenge_link_opened");

    if (v.me) {
      if (v.me.done) return results(v, token);
      if (v.expired) return message("This challenge expired", "Start a fresh one and send it back.");
      if (side === "b" && !v.me.b_done) {
        return swipe(deck, [h("h1", { textContent: "Your turn 👀" }), h("p", { textContent: "Swipe honestly. See your score after card 5." })],
          (answers) => submit({ code, token, side: "b", answers }, (n) => { history.replaceState(null, "", `${HOME}#${code}.${token}`); results(n, token); }));
      }
      return handoff(code, token, deck);
    }

    if (v.expired) return message("This challenge expired", "Start a fresh one and send it back.");
    const who = (v.host && v.host.name) || "A couple";
    const headline = v.host && v.host.done ? `${who} got ${v.host.score}/5. Beat them.` : `${who} challenged you`;
    swipe(deck, [h("h1", { textContent: headline }), h("p", { textContent: "You swipe, then your person. No app needed." })],
      (answers) => submit({ code, side: "a", answers }, (n) => { history.replaceState(null, "", `${HOME}#${n.code}.${n.token}`); handoff(n.code, n.token, deck); }));
  }

  window.addEventListener("hashchange", route);
  route();
})();
