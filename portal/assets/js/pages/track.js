/* ==========================================================================
   عَد ل — بوابة المتبرع · Track a pledge
   ========================================================================== */
import { t, L } from "../i18n.js";
import { icon } from "../icons.js";
import { esc, money, num, fmtDate, fmtDateTime, param } from "../core.js";
import { source, caseById, STAGES, DEMO_TRACKS, apiMode } from "../data.js";

function statusPill(status) {
  const tone = status === "done" ? "ok" : status === "active" ? "info" : "neutral";
  return `<span class="pill pill--${tone}">${t(`status.${status}`)}</span>`;
}

function timeline(record) {
  return `<ol class="timeline">
    ${STAGES.map((s) => {
      const stage = record.stages.find((x) => x.key === s.key) || { status: "pending" };
      const cls = stage.status === "done" ? "is-done" : stage.status === "active" ? "is-active" : "is-pending";
      return `<li class="timeline__item ${cls}">
        <span class="timeline__dot">${icon(stage.status === "done" ? "check" : s.icon)}</span>
        <div>
          <p class="timeline__title">${t(`status.${s.key}`)} ${statusPill(stage.status)}</p>
          ${stage.at ? `<p class="timeline__time">${fmtDateTime(stage.at)}</p>` : ""}
          ${stage.by ? `<p class="timeline__desc"><strong>${esc(L(stage.by))}</strong>${stage.note ? ` — ${esc(L(stage.note))}` : ""}</p>` : stage.note ? `<p class="timeline__desc">${esc(L(stage.note))}</p>` : ""}
        </div>
      </li>`;
    }).join("")}
  </ol>`;
}

function proofPanel(record) {
  const p = record.proof;
  if (!p) {
    return `<div class="empty">
      ${icon("truck")}
      <p class="empty__title">${t("track.empty")}</p>
      <p class="empty__text">${t("track.emptyText")}</p>
    </div>`;
  }
  return `<div class="proof">
    <div class="proof__head">${icon("shield")}${t("track.proof")}</div>
    <div class="proof__photo">
      <div>${icon("file-text")}<div>${t("track.photoPlaceholder")}</div></div>
    </div>
    <div class="proof__grid">
      <div class="proof__cell"><div class="proof__label">${t("track.officer")}</div><div class="proof__value">${esc(L(p.officer))}</div></div>
      <div class="proof__cell"><div class="proof__label">${t("track.location")}</div><div class="proof__value">${esc(L(p.gps))}</div></div>
      <div class="proof__cell"><div class="proof__label">${t("track.signature")}</div><div class="proof__value">${fmtDate(p.signatureAt)}</div></div>
      <div class="proof__cell"><div class="proof__label">${t("track.spent")}</div><div class="proof__value money">${money(p.amountSpent)}</div></div>
      <div class="proof__cell"><div class="proof__label">${t("track.photo")}</div><div class="proof__value mono">${esc(p.photoHash)}</div></div>
      <div class="proof__cell"><div class="proof__label">${t("track.hash")}</div><div class="proof__value mono">${esc(p.receiptHash)}</div></div>
    </div>
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th>${t("case.item")}</th><th class="num">${t("case.qty")}</th><th class="num">${t("case.line")}</th></tr></thead>
        <tbody>
          ${p.items
            .map(
              (i) => `<tr>
                <td data-label="${t("case.item")}">${esc(L(i.item))}</td>
                <td data-label="${t("case.qty")}" class="num">${num(i.qty)}</td>
                <td data-label="${t("case.line")}" class="num">${money(i.qty * i.price)}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

function recordHtml(record) {
  const c = record.case || caseById(record.caseId);
  return `<div class="stack u-mt-5">
    <div class="grid-2">
      <div class="panel">
        <div class="panel__head"><h2 class="panel__title">${icon("receipt")}${t("track.case")}</h2></div>
        <div class="panel__body">
          <p class="code-chip">${esc(record.code)}</p>
          ${
            c
              ? `<p class="u-mt-3"><a href="case.html?id=${encodeURIComponent(c.id)}">${esc(c.title ? L(c.title) : L(c.headline))} ${icon("arrow-left")}</a></p>
                 <p class="u-xs u-muted u-mt-2">${esc(c.id)} · ${t(`region.${c.region || c.regionId}`)}</p>`
              : ""
          }
          <dl class="u-mt-4" style="display:grid;gap:10px;margin:0">
            <div class="u-between"><dt class="u-sm u-muted">${t("track.amount")}</dt><dd class="money" style="margin:0">${money(record.amount)}</dd></div>
            <div class="u-between"><dt class="u-sm u-muted">${t("track.method")}</dt><dd class="u-sm" style="margin:0">${esc(L(record.method))}</dd></div>
            <div class="u-between"><dt class="u-sm u-muted">${t("track.created")}</dt><dd class="u-sm" style="margin:0">${fmtDateTime(record.createdAt)}</dd></div>
          </dl>
        </div>
      </div>

      <div class="panel">
        <div class="panel__head"><h2 class="panel__title">${icon("fingerprint")}${t("track.progress")}</h2></div>
        <div class="panel__body">${timeline(record)}</div>
      </div>
    </div>

    <div class="panel">
      <div class="panel__head">
        <h2 class="panel__title">${icon("truck")}${t("track.proof")}</h2>
        <span class="u-xs u-muted">${t("track.proofNote")}</span>
      </div>
      <div class="panel__body">${proofPanel(record)}</div>
    </div>
  </div>`;
}

export function render() {
  return `<section class="section">
    <div class="wrap">
      <div class="section__head">
        <span class="eyebrow">${t("give.brandSub")}</span>
        <h1 class="section__title">${t("track.title")}</h1>
        <p class="section__lead">${t("track.lead")}</p>
      </div>

      <form class="filters" data-form>
        <label class="field">
          <span class="field__label">${t("track.code")}</span>
          <input class="input" type="text" name="code" data-code placeholder="ADL-7K2M" dir="ltr" autocomplete="off" spellcheck="false" />
        </label>
        <button class="btn btn--primary" type="submit">${icon("search")}${t("track.search")}</button>
        <div class="field">
          <span class="field__label">${t("track.demo")}</span>
          <div class="u-row u-wrap">
            ${apiMode() ? "" : Object.keys(DEMO_TRACKS).map((code) => `<button class="chip" type="button" data-demo="${code}">${code}</button>`).join("")}
          </div>
        </div>
      </form>

      <div data-result aria-live="polite"></div>
    </div>
  </section>`;
}

export function mount(root) {
  const form = root.querySelector("[data-form]");
  const input = root.querySelector("[data-code]");
  const result = root.querySelector("[data-result]");

  async function load(code) {
    if (!code) return;
    result.innerHTML = `<p class="u-mt-5 u-muted">${t("common.loading")}</p>`;
    const record = await source.getTracking(code);
    if (!record) {
      result.innerHTML = `<div class="note u-mt-5">${icon("alert-triangle")}<span>${t("track.notFound")}</span></div>`;
      return;
    }
    input.value = record.code;
    result.innerHTML = recordHtml(record);
    history.replaceState({}, "", `track.html?code=${encodeURIComponent(record.code)}`);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    load(input.value.trim());
  });

  root.querySelectorAll("[data-demo]").forEach((btn) =>
    btn.addEventListener("click", () => load(btn.dataset.demo))
  );

  const code = param("code");
  if (code) load(code);
}
