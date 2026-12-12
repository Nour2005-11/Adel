/* ==========================================================================
   عَد ل — بوابة المتبرع · My giving (pledges made from this device)
   ========================================================================== */
import { t, L } from "../i18n.js";
import { icon } from "../icons.js";
import { esc, money, fmtDateTime } from "../core.js";
import { source, remainingOf } from "../data.js";

function row(p) {
  const c = p.case;
  return `<article class="case-card">
    <div class="case-card__top">
      <span class="case-card__ref">${esc(p.code)}</span>
      <span class="pill pill--ok">${icon("check-circle")}${t("status.received")}</span>
    </div>
    <h3 class="case-card__title">${c ? `<a href="case.html?id=${encodeURIComponent(c.id)}">${esc(L(c.title))}</a>` : "—"}</h3>
    <p class="case-card__summary">${c ? esc(L(c.family)) : ""}</p>
    <div class="case-card__facts">
      <span class="fact">${icon("receipt")}${money(p.amount)}</span>
      <span class="fact">${icon("calendar")}${fmtDateTime(p.createdAt)}</span>
      ${c ? `<span class="fact">${icon("package")}${t("card.raisedOf", { t: money(remainingOf(c)) })}</span>` : ""}
    </div>
    <div class="case-card__foot">
      <span class="u-xs u-muted">${p.anonymous ? t("donate.anonymous") : ""}</span>
      <a class="btn btn--outline btn--sm" href="track.html?code=${encodeURIComponent(p.code)}">${t("confirm.track")}${icon("arrow-left")}</a>
    </div>
  </article>`;
}

export function render() {
  return `<section class="section">
    <div class="wrap">
      <div class="section__head">
        <span class="eyebrow">${t("give.brandSub")}</span>
        <h1 class="section__title">${t("mine.title")}</h1>
        <p class="section__lead">${t("mine.lead")}</p>
      </div>
      <div data-list><p class="u-muted">${t("common.loading")}</p></div>
      <p class="u-mt-5" data-actions hidden>
        <button class="btn btn--ghost btn--sm" type="button" data-clear>${icon("x")}${t("mine.clear")}</button>
      </p>
    </div>
  </section>`;
}

export function mount(root) {
  const list = root.querySelector("[data-list]");
  const actions = root.querySelector("[data-actions]");

  async function paint() {
    const rows = await source.myPledges();
    actions.hidden = rows.length === 0;
    list.innerHTML = rows.length
      ? `<div class="case-grid">${rows.map(row).join("")}</div>`
      : `<div class="empty">
          ${icon("gift")}
          <p class="empty__title">${t("mine.empty")}</p>
          <p class="empty__text">${t("mine.emptyText")}</p>
          <p class="u-mt-4"><a class="btn btn--primary" href="index.html">${t("mine.browse")}</a></p>
        </div>`;
  }

  root.querySelector("[data-clear]").addEventListener("click", async () => {
    await source.clearPledges();
    paint();
  });

  paint();
}
