/* ==========================================================================
   عَد ل — بوابة المتبرع · Boot
   Each HTML page sets <body data-page="..."> and this script renders the
   shared chrome around the matching module. No router, no framework: every
   page ships only the JS it needs.
   ========================================================================== */
import { applyDocumentLang, onLangChange, t } from "./i18n.js";
import { header, footer, bindChrome } from "./chrome.js";

const PAGES = {
  home: () => import("./pages/home.js"),
  case: () => import("./pages/case.js"),
  track: () => import("./pages/track.js"),
  mine: () => import("./pages/mine.js"),
  partners: () => import("./pages/partners.js"),
};

const page = document.body.dataset.page || "home";
const head = document.getElementById("site-head");
const view = document.getElementById("view");
const foot = document.getElementById("site-foot");

let mod = null;

async function render() {
  mod = await PAGES[page]();
  head.innerHTML = header(page);
  foot.innerHTML = footer();
  view.innerHTML = mod.render();
  mod.mount?.(view);
  bindChrome(document);
  applyDocumentLang();
  const title = t({ home: "nav.cases", case: "nav.case", track: "nav.track", mine: "nav.mine", partners: "nav.orgLogin" }[page] || "nav.cases");
  document.title = `${title} · ${t("app.name")} — ${t("give.brandSub")}`;
}

/* Language switch repaints from state already in memory — no network round trip. */
onLangChange(() => {
  if (!mod) return;
  head.innerHTML = header(page);
  foot.innerHTML = footer();
  view.innerHTML = mod.render();
  mod.mount?.(view);
  bindChrome(document);
});

applyDocumentLang();
render();
