/* ==========================================================================
   عَد ل — بوابة المتبرع · Case detail and pledge
   ========================================================================== */
import { t, L } from "../i18n.js";
import { icon } from "../icons.js";
import { esc, money, num, fmtDate, param } from "../core.js";
import { source, ORGS, progressOf, remainingOf } from "../data.js";

let current = null;

function notFound() {
  return `<section class="section">
    <div class="wrap">
      <div class="empty">
        ${icon("file-text")}
        <p class="empty__title">${t("state.notFound")}</p>
        <p class="empty__text">${t("state.notFoundText")}</p>
        <p class="u-mt-4"><a class="btn btn--outline" href="index.html">${t("home.ctaPrimary")}</a></p>
      </div>
    </div>
  </section>`;
}

function needsTable(c) {
  return `<div class="table-wrap">
    <table class="table">
      <thead>
        <tr>
          <th>${t("case.item")}</th>
          <th class="num">${t("case.qty")}</th>
          <th class="num">${t("case.unit")}</th>
          <th class="num">${t("case.line")}</th>
        </tr>
      </thead>
      <tbody>
        ${c.needs
          .map(
            (n) => `<tr>
              <td data-label="${t("case.item")}">${esc(L(n.item))}</td>
              <td data-label="${t("case.qty")}" class="num">${num(n.qty)}</td>
              <td data-label="${t("case.unit")}" class="num">${money(n.unit)}</td>
              <td data-label="${t("case.line")}" class="num">${money(n.qty * n.unit)}</td>
            </tr>`
          )
          .join("")}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">${t("case.total")}</td>
          <td class="num" data-label="${t("case.total")}">${money(c.target)}</td>
        </tr>
      </tfoot>
    </table>
  </div>`;
}

function panel(c) {
  const remaining = remainingOf(c);
  const pct = progressOf(c);
  const presets = [50, 100, 250].filter((v) => v < remaining);
  return `<div class="donate" data-donate>
    <p class="hero__aside-title">${t("donate.title")}</p>
    <p class="donate__amount u-mt-2">${money(remaining)}</p>
    <p class="donate__caption">${t("donate.remaining")}</p>
    <div class="progress">
      <div class="progress__head">
        <span>${t("card.funded", { p: num(pct) })}</span>
        <span class="money">${money(c.raised)} <small>${t("card.raisedOf", { t: money(c.target) })}</small></span>
      </div>
      <div class="progress__track"><div class="progress__bar" style="width:${pct}%"></div></div>
    </div>

    <p class="field__label u-mt-4">${t("donate.chooseAmount")}</p>
    <div class="amounts">
      ${presets.map((v) => `<button class="amount-btn" type="button" data-amount="${v}">${money(v)}</button>`).join("")}
      <button class="amount-btn amount-btn--wide" type="button" data-amount="${remaining}">${t("donate.full")} · ${money(remaining)}</button>
    </div>

    <label class="field">
      <span class="field__label">${t("donate.custom")}</span>
      <input class="input" type="number" min="1" step="1" inputmode="numeric" data-custom placeholder="0" />
    </label>

    <p class="field__label u-mt-4">${t("donate.method")}</p>
    <div class="radio-row" data-methods>
      <label class="radio-card is-active" data-method-card="cash">
        <input type="radio" name="method" value="cash" checked />
        <span>
          <span class="radio-card__title">${t("donate.methodCash")}</span>
          <span class="radio-card__text">${t("donate.methodCashText")}</span>
        </span>
      </label>
      <label class="radio-card" data-method-card="inkind">
        <input type="radio" name="method" value="inkind" />
        <span>
          <span class="radio-card__title">${t("donate.methodInkind")}</span>
          <span class="radio-card__text">${t("donate.methodInkindText")}</span>
        </span>
      </label>
    </div>

    <label class="check-row">
      <input type="checkbox" data-anonymous />
      <span>${t("donate.anonymous")}</span>
    </label>

    <label class="field">
      <span class="field__label">${t("donate.contact")} <span class="u-muted">(${t("common.optional")})</span></span>
      <input class="input" type="text" data-contact autocomplete="email" dir="ltr" />
      <span class="field__hint">${t("donate.contactHint")}</span>
    </label>

    <button class="btn btn--green btn--block btn--lg u-mt-4" type="button" data-submit>${t("donate.submit")}</button>
    <p class="donate__fine">${t("donate.fine")}</p>
  </div>`;
}

function confirmHtml(pledge) {
  return `<div class="confirm" data-confirm>
    <span class="confirm__icon">${icon("check")}</span>
    <p class="confirm__title">${t("confirm.title")}</p>
    <p class="confirm__text">${t("confirm.text")}</p>
    <p class="code-chip" data-code>${esc(pledge.code)}</p>
    <div class="confirm__actions">
      <a class="btn btn--primary" href="track.html?code=${encodeURIComponent(pledge.code)}">${t("confirm.track")}${icon("arrow-left")}</a>
      <a class="btn btn--outline" href="index.html">${t("confirm.another")}</a>
    </div>
  </div>`;
}

export function render() {
  if (!current) return `<div class="wrap"><p class="section u-muted">${t("common.loading")}</p></div>`;
  const c = current;
  const org = typeof c.verifiedBy === "object" ? c.verifiedBy : ORGS[c.verifiedBy] || { ar: "—", en: "—" };

  return `<div class="wrap">
    <nav class="breadcrumb" aria-label="breadcrumb">
      <a href="index.html">${t("nav.cases")}</a>${icon("chevron-left")}
      <span>${esc(c.id)}</span>
    </nav>

    <div class="case-layout">
      <div class="stack">
        <div class="panel">
          <div class="panel__body">
            <span class="pill pill--${c.band === "critical" ? "danger" : c.band === "high" ? "warn" : "info"}">
              ${icon("alert-triangle")}${t(`band.${c.band}`)} · ${num(c.score)}/100
            </span>
            <h1 class="case-title u-mt-3">${esc(L(c.title))}</h1>
            <div class="case-sub">
              <span class="fact">${icon("users")}${esc(L(c.family))} · ${num(c.familySize)} ${t("card.members")} · ${num(c.children)} ${t("card.children")}</span>
              <span class="fact">${icon("map-pin")}${t(`region.${c.region}`)}</span>
              <span class="fact">${icon("clock")}${t("card.daysLeft", { n: num(c.daysLeft) })}</span>
              <span class="fact">${icon("refresh")}${t("case.updated", { when: fmtDate(c.updatedAt) })}</span>
            </div>
          </div>
          <div class="verify-row">
            ${icon("shield")}
            <span>${t("case.verified")} · ${t("case.verifiedBy", { org: L(org) })} · ${t("case.lastVisit", { when: L(c.lastVisit) })}</span>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head"><h2 class="panel__title">${icon("file-text")}${t("case.story")}</h2></div>
          <div class="panel__body">
            <div class="case-story"><p>${esc(L(c.story))}</p></div>
            <p class="u-xs u-muted u-mt-4">${icon("lock")} ${t("case.privacy")}</p>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head">
            <h2 class="panel__title">${icon("package")}${t("case.needs")}</h2>
            <span class="money">${money(c.target)}</span>
          </div>
          ${needsTable(c)}
        </div>

        <div class="panel">
          <div class="panel__head"><h2 class="panel__title">${icon("activity")}${t("case.why")}</h2></div>
          <div class="panel__body">
            <ul class="factor-list">
              ${c.factors.map((f) => `<li class="factor">${icon("alert-triangle")}<span>${esc(L(f))}</span></li>`).join("")}
            </ul>
            <div class="note u-mt-4">${icon("info")}<span>${t("case.whyNote")}</span></div>
          </div>
        </div>
      </div>

      <aside>${panel(c)}</aside>
    </div>

    <div class="donate-bar" data-bar>
      <div>
        <p class="donate-bar__label">${t("donate.remaining")}</p>
        <p class="donate-bar__amount money">${money(remainingOf(c))}</p>
      </div>
      <button class="btn btn--green" type="button" data-bar-cta>${t("donate.title")}</button>
    </div>
  </div>`;
}

/** Keeps the pledge button within thumb reach while the story scrolls by. */
function bindDonateBar(root, panelEl) {
  const bar = root.querySelector("[data-bar]");
  if (!bar) return;
  document.body.classList.add("has-donate-bar");

  const cta = bar.querySelector("[data-bar-cta]");
  cta.addEventListener("click", () => {
    panelEl.scrollIntoView({ behavior: "smooth", block: "center" });
    panelEl.querySelector("[data-custom]")?.focus({ preventScroll: true });
  });

  let ticking = false;
  const update = () => {
    ticking = false;
    if (bar.hidden) return;
    const r = panelEl.getBoundingClientRect();
    const onScreen = r.top < window.innerHeight && r.bottom > 0;
    bar.classList.toggle("is-visible", window.scrollY > 240 && !onScreen);
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

export function mount(root) {
  const id = param("id");
  const view = root;

  source.getCase(id).then((c) => {
    if (!c) {
      view.innerHTML = notFound();
      return;
    }
    current = c;
    view.innerHTML = render();
    bind(root, c);
  });
}

function bind(root, c) {
  const box = root.querySelector("[data-donate]");
  if (!box) return;

  bindDonateBar(root, box);

  let amount = 0;
  const custom = box.querySelector("[data-custom]");
  const buttons = [...box.querySelectorAll("[data-amount]")];

  const setAmount = (v) => {
    amount = Math.min(Math.max(1, Math.round(Number(v) || 0)), remainingOf(c));
    custom.value = amount || "";
    buttons.forEach((b) => b.classList.toggle("is-active", Number(b.dataset.amount) === amount));
  };

  buttons.forEach((b) => b.addEventListener("click", () => setAmount(b.dataset.amount)));
  custom.addEventListener("input", () => {
    amount = Math.min(Math.max(1, Math.round(Number(custom.value) || 0)), remainingOf(c));
    buttons.forEach((b) => b.classList.toggle("is-active", Number(b.dataset.amount) === amount));
  });

  box.querySelectorAll("[data-method-card]").forEach((cardEl) =>
    cardEl.addEventListener("click", () => {
      box.querySelectorAll("[data-method-card]").forEach((el) => el.classList.toggle("is-active", el === cardEl));
    })
  );

  const bar = root.querySelector("[data-bar]");
  box.querySelector("[data-submit]").addEventListener("click", async () => {
    if (!amount) {
      custom.focus();
      custom.reportValidity?.();
      return;
    }
    const method = box.querySelector('input[name="method"]:checked')?.value || "cash";
    const btn = box.querySelector("[data-submit]");
    btn.disabled = true;
    try {
      const pledge = await source.createPledge({
        caseId: c.id,
        amount,
        method,
        anonymous: box.querySelector("[data-anonymous]").checked,
        contact: box.querySelector("[data-contact]").value.trim(),
      });
      box.outerHTML = confirmHtml(pledge);
      bar?.classList.remove("is-visible");
      if (bar) bar.hidden = true;
    } catch {
      btn.disabled = false;
      alert(t("donate.error"));
    }
  });
}
