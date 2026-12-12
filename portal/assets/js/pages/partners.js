/* ==========================================================================
   عَد ل — بوابة المتبرع · Partner entry page
   The public portal and the operations system are two separate builds on
   purpose (see docs/architecture/README.md). This page is the single door
   between them: existing partners jump to the operations system, new
   organisations read the brief and get in touch.
   ========================================================================== */
import { t } from "../i18n.js";
import { icon } from "../icons.js";

/** Where the operations system lives. Set window.ADL_OPS_URL in config.js. */
export const opsUrl = () => window.ADL_OPS_URL || "https://nour2005-11.github.io/Adel/";

export function render() {
  return `
  <section class="section">
    <div class="wrap">
      <div class="section__head">
        <span class="eyebrow">${t("partners.eyebrow")}</span>
        <h1 class="section__title">${t("partners.title")}</h1>
        <p class="section__lead">${t("partners.lead")}</p>
      </div>
      <div class="grid-2">
        <div class="panel">
          <div class="panel__head"><h2 class="panel__title">${icon("building")}${t("partners.existing")}</h2></div>
          <div class="panel__body">
            <p class="u-sm">${t("partners.existingText")}</p>
            <p class="u-mt-5">
              <a class="btn btn--primary" href="${opsUrl()}" target="_blank" rel="noopener noreferrer">
                ${icon("arrow-left")}${t("partners.signIn")}
              </a>
            </p>
            <p class="u-xs u-muted u-mt-3">${t("partners.signInNote")}</p>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head"><h2 class="panel__title">${icon("shield")}${t("partners.join")}</h2></div>
          <div class="panel__body">
            <p class="u-sm">${t("partners.joinText")}</p>
            <ol class="u-mt-4" style="display:grid;gap:8px;padding-inline-start:18px;font-size:var(--fs-sm)">
              <li>${t("partners.joinStep1")}</li>
              <li>${t("partners.joinStep2")}</li>
              <li>${t("partners.joinStep3")}</li>
            </ol>
          </div>
        </div>
      </div>

      <div class="grid-2 u-mt-5">
        <div class="panel">
          <div class="panel__head"><h2 class="panel__title">${icon("receipt")}${t("partners.brief")}</h2></div>
          <div class="panel__body">
            <p class="u-sm">${t("partners.briefText")}</p>
            <p class="u-mt-5">
              <a class="btn btn--outline" href="assets/docs/adl-partnership-brief-ar.pdf" download>
                ${icon("package")}${t("partners.briefCta")}
              </a>
            </p>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head"><h2 class="panel__title">${icon("users")}${t("partners.contact")}</h2></div>
          <div class="panel__body">
            <p class="u-sm">${t("partners.contactText")}</p>
            <p class="u-mt-4"><a class="btn btn--green" href="mailto:partners@adl.example?subject=%D8%B7%D9%84%D8%A8%20%D8%A7%D9%86%D8%B6%D9%85%D8%A7%D9%85%20%D9%85%D8%A4%D8%B3%D8%B3%D8%A9">${icon("users")}partners@adl.example</a></p>
          </div>
        </div>
      </div>

      <p class="u-mt-5"><a href="index.html">${t("partners.back")}</a></p>
    </div>
  </section>`;
}

export function mount() {
  /* Static page: the links are plain anchors, nothing to bind. */
}
