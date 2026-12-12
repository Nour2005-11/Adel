/* ==========================================================================
   عَد ل — بوابة المتبرع · Home (waiting families)
   ========================================================================== */
import { t, L } from "../i18n.js";
import { icon } from "../icons.js";
import { esc, money, num } from "../core.js";
import { source, CATEGORIES, REGIONS, progressOf, remainingOf, categoryIcon, bandOf } from "../data.js";

const state = { region: "", category: "", q: "", sort: "need" };

function card(c) {
  const pct = progressOf(c);
  const band = c.band || bandOf(c.score);
  return `<article class="case-card">
    <div class="case-card__top">
      <span class="case-card__ref">${esc(c.id)}</span>
      <span class="pill pill--${band === "critical" ? "danger" : band === "high" ? "warn" : "info"}">
        ${icon("alert-triangle")}${t(`band.${band}`)}
      </span>
    </div>
    <h3 class="case-card__title"><a href="case.html?id=${encodeURIComponent(c.id)}">${esc(L(c.title))}</a></h3>
    <p class="case-card__summary">${esc(L(c.summary))}</p>
    <div class="case-card__facts">
      <span class="fact">${icon("users")}${esc(L(c.family))} · ${num(c.familySize)} ${t("card.members")}</span>
      <span class="fact">${icon("map-pin")}${t(`region.${c.region}`)}</span>
      <span class="fact">${icon("clock")}${t("card.daysLeft", { n: num(c.daysLeft) })}</span>
    </div>
    <div class="progress">
      <div class="progress__head">
        <span>${t("card.funded", { p: num(pct) })}</span>
        <span class="money">${money(c.raised)} <small>${t("card.raisedOf", { t: money(c.target) })}</small></span>
      </div>
      <div class="progress__track"><div class="progress__bar ${pct < 30 ? "progress__bar--danger" : pct < 60 ? "progress__bar--warn" : ""}" style="width:${pct}%"></div></div>
    </div>
    <div class="case-card__foot u-mt-4">
      <span class="u-xs u-muted">${icon("package")} ${esc(L(c.delivery))}</span>
      <a class="btn btn--outline btn--sm" href="case.html?id=${encodeURIComponent(c.id)}">${t("card.view")}${icon("arrow-left")}</a>
    </div>
  </article>`;
}

function figuresHtml(s) {
  return `<div class="hero__figures">
    <div><div class="figure__value u-num">${num(s.cases)}</div><div class="figure__label">${t("home.figFamilies")}</div></div>
    <div><div class="figure__value u-num">${num(s.people)}</div><div class="figure__label">${t("home.figPeople")}</div></div>
    <div><div class="figure__value u-num">${num(s.children)}</div><div class="figure__label">${t("home.figChildren")}</div></div>
    <div><div class="figure__value u-num">${money(s.raised)}</div><div class="figure__label">${t("home.figRaised")}</div></div>
  </div>`;
}

export function render() {
  return `<section class="hero">
    <div class="wrap hero__grid">
      <div>
        <span class="eyebrow">${t("home.eyebrow")}</span>
        <h1>${t("home.title1")} <em>${t("home.titleAccent")}</em>${t("home.title2") ? `<br />${t("home.title2")}` : ""}</h1>
        <p class="hero__lead">${t("home.lead")}</p>
        <div class="hero__cta">
          <a class="btn btn--primary btn--lg" href="#families">${t("home.ctaPrimary")}${icon("arrow-left")}</a>
          <a class="btn btn--outline btn--lg" href="#how">${t("home.ctaSecondary")}</a>
        </div>
        <p class="hero__note">${icon("lock")}<span>${t("home.note")}</span></p>
      </div>
      <aside class="hero__aside">
        <p class="hero__aside-title">${t("home.asideTitle")}</p>
        <div data-figures>${figuresHtml({ cases: 8, people: 48, children: 27, raised: 8017 })}</div>
        <p class="hero__aside-foot">${icon("fingerprint")}<span>${t("home.asideFoot")}</span></p>
      </aside>
    </div>
  </section>

  <section class="section" id="families">
    <div class="wrap">
      <div class="filters" role="search">
        <div class="filters__row" data-chips>
          <button class="chip is-active" type="button" data-category="">${icon("filter")}${t("filters.all")}</button>
          ${CATEGORIES.map(
            (c) => `<button class="chip" type="button" data-category="${c.id}">${icon(c.icon)}${t(`cat.${c.id}`)}</button>`
          ).join("")}
        </div>
        <label class="field search-field">
          <span class="sr-only">${t("filters.search")}</span>
          ${icon("search")}
          <input class="input" type="search" data-search placeholder="${t("filters.search")}" />
        </label>
        <label class="field">
          <span class="field__label">${t("filters.region")}</span>
          <select class="select" data-region>
            <option value="">${t("filters.allRegions")}</option>
            ${REGIONS.map((r) => `<option value="${r}">${t(`region.${r}`)}</option>`).join("")}
          </select>
        </label>
        <label class="field">
          <span class="field__label">${t("filters.sort")}</span>
          <select class="select" data-sort>
            <option value="need">${t("filters.sortNeed")}</option>
            <option value="gap">${t("filters.sortGap")}</option>
            <option value="urgent">${t("filters.sortUrgent")}</option>
          </select>
        </label>
      </div>

      <div class="results-bar">
        <span><strong data-count>0</strong> ${t("filters.results")}</span>
        <span class="u-xs u-muted">${icon("shield")} ${t("footer.trust1")}</span>
      </div>

      <div class="case-grid" data-grid aria-live="polite"></div>
    </div>
  </section>

  <section class="section section--tight" id="how">
    <div class="wrap">
      <div class="section__head">
        <span class="eyebrow">${t("how.eyebrow")}</span>
        <h2 class="section__title">${t("how.title")}</h2>
        <p class="section__lead">${t("how.lead")}</p>
      </div>
      <div class="steps">
        ${[1, 2, 3, 4]
          .map(
            (i) => `<article class="step-card">
              <span class="step-card__num">${num(i)}</span>
              <h3 class="step-card__title">${t(`how.s${i}Title`)}</h3>
              <p class="step-card__text">${t(`how.s${i}Text`)}</p>
            </article>`
          )
          .join("")}
      </div>
      <div class="note u-mt-5">${icon("info")}<span>${t("case.whyNote")}</span></div>
    </div>
  </section>`;
}

export function mount(root) {
  const grid = root.querySelector("[data-grid]");
  const count = root.querySelector("[data-count]");
  const search = root.querySelector("[data-search]");

  async function paint() {
    const rows = await source.listCases(state);
    count.textContent = num(rows.length);
    grid.querySelector("[data-reset]")?.addEventListener("click", reset);
    grid.innerHTML = rows.length
      ? rows.map(card).join("")
      : `<div class="empty" style="grid-column:1/-1">
          ${icon("search")}
          <p class="empty__title">${t("filters.emptyTitle")}</p>
          <p class="empty__text">${t("filters.emptyText")}</p>
          <p class="u-mt-4"><button class="btn btn--outline btn--sm" type="button" data-reset>${t("filters.clear")}</button></p>
        </div>`;
  }

  function reset() {
    state.region = "";
    state.category = "";
    state.q = "";
    root.querySelectorAll("[data-category]").forEach((b) => b.classList.toggle("is-active", b.dataset.category === ""));
    root.querySelector("[data-region]").value = "";
    search.value = "";
    paint();
  }

  root.querySelectorAll("[data-category]").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.category = btn.dataset.category;
      root.querySelectorAll("[data-category]").forEach((b) => b.classList.toggle("is-active", b === btn));
      paint();
    })
  );

  root.querySelector("[data-region]").addEventListener("change", (e) => {
    state.region = e.target.value;
    paint();
  });

  root.querySelector("[data-sort]").addEventListener("change", (e) => {
    state.sort = e.target.value;
    paint();
  });

  let timer = null;
  search.addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = e.target.value;
      paint();
    }, 180);
  });

  source.stats().then((s) => {
    const box = root.querySelector("[data-figures]");
    if (box) box.innerHTML = figuresHtml(s);
  });

  paint();
}
