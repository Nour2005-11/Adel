/* ==========================================================================
   عَد ل — بوابة المتبرع · Header and footer shared by every page
   ========================================================================== */
import { t } from "./i18n.js";
import { icon } from "./icons.js";

const NAV = [
  { href: "index.html", key: "nav.cases", page: "home" },
  { href: "track.html", key: "nav.track", page: "track" },
  { href: "my-giving.html", key: "nav.mine", page: "mine" },
];

function navLinks(active, cls = "") {
  return NAV.map(
    (l) => `<a class="${cls}" href="${l.href}" ${active === l.page ? 'aria-current="page"' : ""}>${t(l.key)}</a>`
  ).join("");
}

export function header(active = "home") {
  return `<div class="topstrip">
      <div class="wrap topstrip__inner">
        <span class="topstrip__note">${icon("shield")}${t("give.topnote")}</span>
        <span class="topstrip__actions">
          <button class="lang-btn" type="button" data-lang>
            ${icon("languages")}${t("app.name") === "ADL" ? "العربية" : "English"}
          </button>
        </span>
      </div>
    </div>
    <header class="site-head">
      <div class="wrap site-head__inner">
        <a class="brand" href="index.html" aria-label="${t("app.name")}">
          <img class="brand__mark" src="assets/img/logo.webp" alt="" width="46" height="46" />
          <span>
            <span class="brand__name">${t("app.name")}</span>
            <span class="brand__sub">${t("give.brandSub")}</span>
          </span>
        </a>
        <nav class="site-nav" aria-label="${t("nav.menu")}">${navLinks(active)}</nav>
        <div class="site-head__actions">
          <a class="btn btn--outline btn--sm" href="${active === "partners" ? "index.html" : "partners.html"}">
            ${icon("building")}${t(active === "partners" ? "partners.backShort" : "nav.orgLogin")}
          </a>
        </div>
      </div>
    </header>
    <div class="mobile-nav">
      <nav class="wrap mobile-nav__inner" aria-label="${t("nav.menu")}">${navLinks(active)}</nav>
    </div>`;
}

export function footer() {
  return `<footer class="site-foot">
    <div class="wrap">
      <div class="site-foot__grid">
        <div>
          <div class="site-foot__brand">
            <img class="brand__mark" src="assets/img/logo.webp" alt="" width="40" height="40" />
            <span>
              <span class="brand__name">${t("app.name")}</span>
              <span class="brand__sub">${t("app.tagline")}</span>
            </span>
          </div>
          <p>${t("footer.note")}</p>
        </div>
        <div>
          <h3>${t("footer.links")}</h3>
          <ul class="site-foot__list">
            <li><a href="index.html">${t("nav.cases")}</a></li>
            <li><a href="track.html">${t("nav.track")}</a></li>
            <li><a href="my-giving.html">${t("nav.mine")}</a></li>
          </ul>
        </div>
        <div>
          <h3>${t("footer.trust")}</h3>
          <ul class="site-foot__list">
            <li>${t("footer.trust1")}</li>
            <li>${t("footer.trust2")}</li>
            <li>${t("footer.trust3")}</li>
          </ul>
        </div>
      </div>
      <div class="site-foot__legal">
        <span>${t("footer.legal")}</span>
        <span>${t("footer.demoNote")}</span>
      </div>
    </div>
  </footer>`;
}

/** Language toggle + any shared behaviour on the page. */
export function bindChrome(root = document) {
  root.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => import("./i18n.js").then(({ toggleLang }) => toggleLang()));
  });
}
