/* ==========================================================================
   Donor side — public giving screens
   /cases            the list a donor chooses from (hardest first)
   /cases/:id        one case: the story, the remaining amount, the pledge form
   /track/:code      the journey of one donation, step by step

   No login, no household data: these screens only talk to /api/v1/public/*.
   ========================================================================== */
import { t, getLang, toggleLang } from "../i18n.js";
import { icon, esc, qs, qsa, progressBar, toast, openModal } from "../ui.js";
import { fmtNum } from "../data.js";
import { request } from "../api.js";

/* --------------------------------- Helpers -------------------------------- */
const money = (v) => `<bdi dir="ltr">${fmtNum(Math.round(Number(v) || 0))}$</bdi>`;
const when = (iso) =>
  iso
    ? new Intl.DateTimeFormat(getLang() === "ar" ? "ar-EG" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        numberingSystem: "latn",
      }).format(new Date(iso))
    : t("giving.trackPending");

const URGENCY = {
  critical: { key: "giving.urgency.critical", cls: "gv-urg--critical" },
  high: { key: "giving.urgency.high", cls: "gv-urg--high" },
  normal: { key: "giving.urgency.normal", cls: "gv-urg--normal" },
};

const urgencyPill = (u, status) =>
  status === "delivered"
    ? `<span class="gv-urg gv-urg--delivered"><span class="gv-urg__dot"></span>${t("giving.status.delivered")}</span>`
    : `<span class="gv-urg ${(URGENCY[u] || URGENCY.normal).cls}"><span class="gv-urg__dot"></span>${t(
        (URGENCY[u] || URGENCY.normal).key
      )}</span>`;

function nav(active) {
  const link = (href, key, id) =>
    `<a href="${href}" data-link ${active === id ? 'aria-current="page" style="color:var(--c-primary);font-weight:700"' : ""}>${t(key)}</a>`;
  return `<header class="public-nav">
    <a href="/" class="u-row" style="gap:10px" aria-label="${esc(t("app.name"))}">
      <span class="brand__mark" style="width:38px;height:38px"><img src="assets/img/logo.png" alt="ADL" /></span>
      <span class="brand__text">
        <span class="brand__name" style="font-size:17px">${t("app.name")}</span>
        <span class="brand__sub">${t("app.tagline")}</span>
      </span>
    </a>
    <nav class="public-nav__links" aria-label="primary">
      ${link("/cases", "giving.nav.cases", "cases")}
      ${link("/track", "giving.nav.track", "track")}
      ${link("/cases#how", "giving.nav.how", "how")}
    </nav>
    <div class="public-nav__actions">
      <button class="btn btn--ghost btn--sm" data-lang>${icon("languages")}${t("topbar.lang")}</button>
      <a class="btn btn--outline" href="/login" data-link>${t("giving.nav.orgLogin")}</a>
    </div>
  </header>`;
}

function foot() {
  return `<footer class="public-foot">
    <div class="section__inner" style="padding:0">
      <div class="u-row" style="justify-content:space-between;gap:16px;flex-wrap:wrap;font-size:12px;color:#8fa9ac">
        <span>${t("app.name")} · ${t("app.footer")}</span>
        <span>${t("app.demoNote")}</span>
      </div>
    </div>
  </footer>`;
}

function trustBand() {
  const items = [1, 2, 3, 4].map(
    (i) => `<article class="gv-trust__item">
      <div class="gv-trust__num">${i}</div>
      <h3 class="gv-trust__title">${t(`giving.how${i}Title`)}</h3>
      <p class="gv-trust__text">${t(`giving.how${i}Text`)}</p>
    </article>`
  );
  return `<section class="section gv-trust" id="how">
    <div class="section__inner">
      <div class="section__head">
        <p class="section__eyebrow">${t("giving.howTitle")}</p>
        <h2 class="section__title">${t("giving.howTitle")}</h2>
        <p class="section__lead">${t("giving.howLead")}</p>
      </div>
      <div class="gv-trust__grid">${items.join("")}</div>
    </div>
  </section>`;
}

function loadingBlock() {
  return `<div class="card"><div class="card__body u-center" style="padding:48px 24px">
    <span class="kpi__icon" style="margin:0 auto 12px">${icon("refresh")}</span>
    <p class="u-sm u-muted">${t("common.loading")}</p></div></div>`;
}

function bindLang(root) {
  root.querySelector("[data-lang]")?.addEventListener("click", () => toggleLang());
}

/* ------------------------------- 1. Cases -------------------------------- */
let cache = null;

export const casesList = {
  render() {
    return `<div class="public giving-page">
      ${nav("cases")}
      <section class="gv-hero">
        <div class="gv-hero__inner">
          <span class="gv-hero__eyebrow"><span class="eyebrow__dot"></span>${t("giving.listEyebrow")}</span>
          <h1>${t("giving.listTitle")}</h1>
          <p class="gv-hero__lead">${t("giving.listLead")}</p>
          <div class="gv-hero__stats" data-hero-stats></div>
        </div>
      </section>
      <section class="section">
        <div class="section__inner">
          <div class="gv-filters" data-filters></div>
          <div data-grid>${loadingBlock()}</div>
        </div>
      </section>
      ${trustBand()}
      ${foot()}
    </div>`;
  },

  mount(root) {
    bindLang(root);
    if (location.hash === "#how") setTimeout(() => qs("#how", root)?.scrollIntoView({ behavior: "smooth" }), 400);
    const grid = qs("[data-grid]", root);
    const filters = qs("[data-filters]", root);

    const paint = (rows, active = "all") => {
      const counts = { all: rows.length };
      rows.forEach((r) => (counts[r.urgency] = (counts[r.urgency] || 0) + 1));
      filters.innerHTML = ["all", "critical", "high", "normal"]
        .filter((k) => k === "all" || counts[k])
        .map(
          (k) => `<button class="gv-chip ${k === active ? "is-active" : ""}" data-filter="${k}">
            ${k !== "all" ? `<span class="gv-chip__dot" style="background:${k === "critical" ? "#c0392b" : k === "high" ? "#c98a1e" : "var(--c-secondary)"}"></span>` : ""}
            ${t(k === "all" ? "giving.filterAll" : `giving.urgency.${k}`)}
            <span class="gv-chip__count">${counts[k] || 0}</span>
          </button>`
        )
        .join("");

      const shown = active === "all" ? rows : rows.filter((r) => r.urgency === active);
      grid.innerHTML = shown.length
        ? `<div class="gv-grid">${shown.map(cardHtml).join("")}</div>`
        : `<div class="empty"><span class="empty__icon">${icon("package")}</span>
            <h3 class="empty__title">${t("giving.empty")}</h3>
            <p class="empty__text">${t("giving.emptyText")}</p></div>`;

      qsa("[data-filter]", filters).forEach((b) =>
        b.addEventListener("click", () => paint(rows, b.dataset.filter))
      );
    };

    if (cache) {
      paint(cache);
      return;
    }
    request("GET", "/public/cases", undefined, { auth: false })
      .then(({ data }) => {
        cache = data;
        paint(data);
        const openRows = data.filter((r) => r.status === "open" && r.remaining > 0);
        const need = openRows.reduce((sum, r) => sum + Number(r.remaining || 0), 0);
        const critical = openRows.filter((r) => r.urgency === "critical").length;
        qs("[data-hero-stats]", root).innerHTML = `
          <div class="gv-stat"><b>${fmtNum(openRows.length)}</b><span>${t("giving.statOpen")}</span></div>
          <div class="gv-stat"><b>${fmtNum(critical)}</b><span>${t("giving.statCritical")}</span></div>
          <div class="gv-stat"><b><bdi dir="ltr">${fmtNum(Math.round(need))}$</bdi></b><span>${t("giving.statNeeded")}</span></div>`;
      })
      .catch((e) => {
        grid.innerHTML = `<div class="alert alert--danger"><div>
          <p class="alert__title">${t("state.loadErrorTitle")}</p>
          <p>${esc(e.message)}</p></div></div>`;
      });
  },
};

function cardHtml(c) {
  const open = c.status === "open";
  const pct = c.progress;
  return `<article class="gv-card">
    <div class="gv-card__top">
      ${urgencyPill(c.urgency, c.status)}
      <span class="gv-card__region">${icon("map-pin")}${esc(c.regionName || "—")}</span>
    </div>
    <h2 class="gv-card__title"><a href="/cases/${c.id}" data-link style="color:inherit">${esc(c.title)}</a></h2>
    <p class="gv-card__summary">${esc(c.summary || "")}</p>
    <div class="gv-card__facts">
      <span>${icon("users")} ${t("giving.household", { n: c.householdSize || "—" })}</span>
      ${open && c.remaining > 0 ? `<span>${t("giving.remaining")} <b>${money(c.remaining)}</b></span>` : `<span>${t("giving.status." + c.status)}</span>`}
    </div>
    <div class="gv-progress">
      ${progressBar(pct, pct >= 100 ? "success" : c.urgency === "critical" ? "danger" : "")}
      <div class="gv-progress__row">
        <span>${t("giving.raised")} <b>${money(c.raisedAmount)}</b></span>
        <span>${t("giving.goal")} <b>${money(c.goalAmount)}</b></span>
      </div>
    </div>
    <div class="gv-card__foot">
      <span class="gv-card__left">${esc(c.orgName || "")}</span>
      ${
        open
          ? `<a class="btn btn--primary btn--sm" href="/cases/${c.id}" data-link>${t("giving.give")}${icon("arrow-left")}</a>`
          : `<a class="btn btn--outline btn--sm" href="/cases/${c.id}" data-link>${t("giving.readStory")}</a>`
      }
    </div>
  </article>`;
}

/* ------------------------------ 2. One case ------------------------------ */
let detailSeq = 0;

export const caseDetail = {
  render() {
    return `<div class="public giving-page">
      ${nav("cases")}
      <section class="section" style="padding-top:var(--sp-4)">
        <div class="section__inner">
          <a class="gv-crumb" href="/cases" data-link>${icon("arrow-right")}${t("giving.back")}</a>
          <div data-body>${loadingBlock()}</div>
        </div>
      </section>
      ${foot()}
    </div>`;
  },

  mount(root, ctx) {
    bindLang(root);
    const body = qs("[data-body]", root);
    const seq = ++detailSeq;

    request("GET", `/public/cases/${encodeURIComponent(ctx.params.id)}`, undefined, { auth: false })
      .then(({ data }) => {
        if (seq !== detailSeq) return;
        body.innerHTML = detailHtml(data);
        bindForm(body, data);
      })
      .catch((e) => {
        if (seq !== detailSeq) return;
        body.innerHTML = `<div class="alert alert--danger"><div>
          <p class="alert__title">${t("state.loadErrorTitle")}</p><p>${esc(e.message)}</p>
          <p style="margin-top:12px"><a class="btn btn--outline btn--sm" href="/cases" data-link>${t("giving.back")}</a></p>
        </div></div>`;
      });
  },
};

function detailHtml(c) {
  const open = c.status === "open" && c.remaining > 0;
  const paragraphs = String(c.story || "").split(/\n{2,}/).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("");

  return `<div class="gv-case">
    <div>
      <div class="u-row" style="gap:10px;flex-wrap:wrap;margin-bottom:12px">
        ${urgencyPill(c.urgency, c.status)}
        <span class="gv-card__region">${icon("map-pin")}${esc(c.regionName || "—")}</span>
      </div>
      <h1 class="gv-title">${esc(c.title)}</h1>
      <div class="gv-meta">
        <span>${icon("users")}${t("giving.household", { n: c.householdSize || "—" })}</span>
        <span>${icon("building")}${esc(c.orgName || "—")}</span>
        <span>${icon("shield")}${t("giving.verifiedAt")}: ${when(c.verifiedAt)}</span>
        ${c.donorsCount ? `<span>${icon("heart")}${t("giving.donors", { n: c.donorsCount })}</span>` : ""}
      </div>

      ${c.verificationNote ? `<div class="gv-verify">${icon("check-circle")}<div><b>${t("giving.verifiedBy")} ${esc(c.orgName || "")}:</b> ${esc(c.verificationNote)}</div></div>` : ""}

      <h2 class="gv-section-title">${icon("file-text")}${t("giving.story")}</h2>
      <div class="gv-story">${paragraphs || `<p>${esc(c.summary || "")}</p>`}</div>

      <h2 class="gv-section-title" style="margin-top:var(--sp-6)">${icon("clock")}${t("giving.caseTimeline")}</h2>
      <ol class="timeline">
        ${(c.timeline || [])
          .map(
            (s) => `<li class="timeline__item ${s.at ? "" : "timeline__item--muted"}">
              <div class="timeline__time">${when(s.at)}</div>
              <div class="timeline__title">${esc(s.title)}</div>
            </li>`
          )
          .join("")}
      </ol>
    </div>

    <aside class="gv-aside">
      <div class="gv-aside__head">
        <div class="gv-progress">
          ${progressBar(c.progress, c.progress >= 100 ? "success" : c.urgency === "critical" ? "danger" : "")}
          <div class="gv-progress__row">
            <span>${t("giving.raised")} <b>${money(c.raisedAmount)}</b></span>
            <span>${t("giving.goal")} <b>${money(c.goalAmount)}</b></span>
          </div>
          ${open ? `<p class="gv-aside__note">${t("giving.remainingAmount", { amount: money(c.remaining) })}</p>` : ""}
        </div>
      </div>
      <div class="gv-aside__body">
        ${
          open
            ? `<h2 class="gv-aside__title">${t("giving.formTitle")}</h2>
              <p class="gv-aside__note">${t("giving.formNote")}</p>

              <div class="field">
                <label class="field__label" for="gv-amount">${t("giving.amount")}</label>
                <div class="input-group">
                  <input class="input" id="gv-amount" type="number" inputmode="decimal" min="1" max="${c.remaining}" step="1" value="${Math.min(15, Math.round(c.remaining))}" />
                </div>
                <span class="field__hint">${t("giving.amountHint")}</span>
              </div>

              <div class="gv-amounts" data-quick>
                ${[5, 15, 25, Math.round(c.remaining)]
                  .filter((v, i, a) => v > 0 && a.indexOf(v) === i)
                  .slice(0, 4)
                  .map((v) => `<button type="button" class="gv-amount ${v === Math.min(15, Math.round(c.remaining)) ? "is-active" : ""}" data-amount="${v}">${fmtNum(v)}$</button>`)
                  .join("")}
              </div>

              <div class="field">
                <label class="field__label" for="gv-name">${t("giving.name")} <span class="u-xs u-muted">(${t("common.optional")})</span></label>
                <input class="input" id="gv-name" maxlength="80" autocomplete="name" />
                <span class="field__hint">${t("giving.nameHint")}</span>
              </div>

              <div class="field">
                <label class="field__label" for="gv-email">${t("giving.email")} <span class="u-xs u-muted">(${t("common.optional")})</span></label>
                <input class="input" id="gv-email" type="email" maxlength="120" autocomplete="email" dir="ltr" />
                <span class="field__hint">${t("giving.emailHint")}</span>
              </div>

              <div class="field">
                <label class="field__label" for="gv-channel">${t("giving.channel")}</label>
                <select class="select" id="gv-channel">
                  <option value="card">${t("giving.channel.card")}</option>
                  <option value="wallet">${t("giving.channel.wallet")}</option>
                  <option value="bank_transfer">${t("giving.channel.bank_transfer")}</option>
                  <option value="cash">${t("giving.channel.cash")}</option>
                </select>
              </div>

              <button class="btn btn--primary btn--block btn--lg" data-submit>${icon("heart")}${t("giving.submit")}</button>
              <p class="gv-privacy">${icon("lock")}<span>${t("giving.secure")}</span></p>`
            : `<div class="gv-funded">${c.status === "delivered" ? t("giving.status.delivered") : t("giving.full")}</div>
               <a class="btn btn--outline btn--block" href="/cases" data-link>${t("giving.back")}</a>`
        }
      </div>
    </aside>
  </div>`;
}

function bindForm(scope, c) {
  const input = qs("#gv-amount", scope);
  if (!input) return;

  qsa("[data-amount]", scope).forEach((b) =>
    b.addEventListener("click", () => {
      qsa("[data-amount]", scope).forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      input.value = b.dataset.amount;
    })
  );

  const btn = qs("[data-submit]", scope);
  btn.addEventListener("click", async () => {
    const amount = Number(input.value);
    if (!amount || amount < 1) {
      toast(t("giving.amount"), "error");
      input.focus();
      return;
    }
    if (amount > c.remaining + 0.01) {
      toast(t("giving.remainingAmount", { amount: money(c.remaining) }), "error");
      return;
    }
    btn.disabled = true;
    btn.innerHTML = `${icon("refresh")}${t("giving.submitting")}`;
    try {
      const { data } = await request(
        "POST",
        "/public/donations",
        {
          caseId: c.id,
          amount,
          donorName: qs("#gv-name", scope).value.trim() || null,
          donorEmail: qs("#gv-email", scope).value.trim() || null,
          channel: qs("#gv-channel", scope).value,
        },
        { auth: false }
      );
      cache = null; // the list totals changed
      successModal(data);
    } catch (e) {
      toast(e.message, "error");
      btn.disabled = false;
      btn.innerHTML = `${icon("heart")}${t("giving.submit")}`;
    }
  });
}

function successModal(d) {
  const body = `<div class="gv-success">
    <div class="gv-success__icon">${icon("check")}</div>
    <h3 class="gv-success__title">${t("giving.thanksTitle")}</h3>
    <p class="gv-success__text">${t("giving.thanksText")}</p>
    <div class="gv-success__label">${t("giving.trackingCode")}</div>
    <div class="gv-code">${esc(d.trackingCode)}</div>
    <div class="gv-success__actions">
      <button class="btn btn--ghost btn--block" data-copy>${icon("copy")}${t("common.copy")}</button>
      <a class="btn btn--primary btn--block" href="/track/${encodeURIComponent(d.trackingCode)}" data-link>${t("giving.trackNow")}${icon("arrow-left")}</a>
      <a class="btn btn--outline btn--block" href="/cases" data-link>${t("giving.another")}</a>
    </div>
  </div>`;

  const modal = openModal({ title: t("giving.thanksTitle"), narrow: true, body, footer: "" });
  qs("[data-copy]", modal.el)?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(d.trackingCode);
      toast(t("common.copied"), "success");
    } catch {
      toast(d.trackingCode, "success");
    }
  });
  // Links inside the modal must close it before navigating.
  qsa("a[data-link]", modal.el).forEach((a) => a.addEventListener("click", () => modal.close()));
}

/* -------------------------------- 3. Track ------------------------------- */
let trackSeq = 0;

export const track = {
  render(ctx) {
    const code = (ctx.params.code || "").toUpperCase();
    return `<div class="public giving-page">
      ${nav("track")}
      <section class="gv-track">
        <span class="gv-hero__eyebrow" style="background:var(--c-primary-soft);color:var(--c-primary);border-color:transparent">${t("giving.trackEyebrow")}</span>
        <h1 class="gv-title" style="margin-top:var(--sp-4)">${t("giving.trackTitle")}</h1>
        <p class="u-soft" style="line-height:1.9">${t("giving.trackLead")}</p>
        <form class="gv-track__form" data-track-form>
          <input class="input" name="code" placeholder="${t("giving.trackPlaceholder")}" value="${esc(code)}" dir="ltr" maxlength="20" aria-label="${t("giving.trackingCode")}" />
          <button class="btn btn--primary" type="submit">${icon("search")}${t("giving.trackButton")}</button>
        </form>
        <div data-track-result style="margin-top:var(--sp-6)">${code ? loadingBlock() : ""}</div>
      </section>
      ${foot()}
    </div>`;
  },

  mount(root, ctx) {
    bindLang(root);
    const form = qs("[data-track-form]", root);
    const out = qs("[data-track-result]", root);

    const go = (code) => {
      const c = String(code || "").trim().toUpperCase();
      if (!c) return;
      const seq = ++trackSeq;
      out.innerHTML = loadingBlock();
      request("GET", `/public/donations/${encodeURIComponent(c)}`, undefined, { auth: false })
        .then(({ data }) => {
          if (seq === trackSeq) out.innerHTML = trackHtml(data);
        })
        .catch(() => {
          if (seq !== trackSeq) return;
          out.innerHTML = `<div class="alert alert--warn"><div>
            <p class="alert__title">${t("giving.trackNotFound")}</p>
            <p class="u-sm">${t("giving.trackKeep")}</p></div></div>`;
        });
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      go(qs("input", form).value);
    });

    if (ctx.params.code) go(ctx.params.code);
  },
};

function trackHtml(d) {
  const done = d.status === "delivered";
  const cls = done ? "gv-status--done" : d.status === "dispatched" ? "gv-status--moving" : "";
  const total = ["pledged", "confirmed", "dispatched", "delivered"];
  const reached = total.indexOf(d.status);

  return `<div class="card">
    <div class="card__body">
      <div class="gv-track__head">
        <div>
          <div class="gv-success__label">${t("giving.trackingCode")}</div>
          <div class="gv-code" style="font-size:1.1rem;padding:8px 14px;display:inline-block">${esc(d.trackingCode)}</div>
        </div>
        <span class="gv-status ${cls}">${icon(done ? "check-circle" : "truck")}${t(`giving.step.${d.status}`)}</span>
      </div>

      <div class="kv-strip" style="margin-top:var(--sp-5)">
        <div class="kv-strip__item"><div class="kv-strip__label">${t("giving.trackAmount")}</div><div class="kv-strip__value num">${money(d.amount)}</div></div>
        <div class="kv-strip__item"><div class="kv-strip__label">${t("giving.trackDate")}</div><div class="kv-strip__value">${when(d.createdAt)}</div></div>
        <div class="kv-strip__item"><div class="kv-strip__label">${t("giving.trackCase")}</div><div class="kv-strip__value">${esc(d.case?.title || "—")}</div></div>
      </div>

      <h2 class="gv-section-title" style="margin-top:var(--sp-6)">${icon("clock")}${t("giving.trackSteps")}</h2>
      <ol class="timeline">
        ${(d.steps || [])
          .map((s, i) => {
            const passed = total.indexOf(s.status) <= reached;
            const isProof = s.status === "delivered";
            return `<li class="timeline__item ${passed ? "" : "timeline__item--muted"}">
              <div class="timeline__time">${when(s.at)}</div>
              <div class="timeline__title">${esc(s.title)}</div>
              ${s.note ? `<div class="gv-step-note">${isProof ? `<b>${t("giving.trackProof")}:</b> ` : ""}${esc(s.note)}</div>` : ""}
            </li>`;
          })
          .join("")}
        ${
          !done
            ? `<li class="timeline__item timeline__item--muted">
                <div class="timeline__time">${t("giving.trackPending")}</div>
                <div class="timeline__title">${t("giving.step.delivered")}</div>
              </li>`
            : ""
        }
      </ol>

      <div class="u-row" style="gap:12px;flex-wrap:wrap;margin-top:var(--sp-6)">
        ${d.case ? `<a class="btn btn--outline" href="/cases/${d.case.id}" data-link>${icon("eye")}${t("giving.trackCase")}</a>` : ""}
        <a class="btn btn--ghost" href="/cases" data-link>${icon("heart")}${t("giving.give")}</a>
      </div>
    </div>
  </div>`;
}
