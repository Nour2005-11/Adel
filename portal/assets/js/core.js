/* ==========================================================================
   عَد ل — بوابة المتبرع · Small helpers
   ========================================================================== */
import { getLang } from "./i18n.js";

export const esc = (str) =>
  String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

const NF = new Intl.NumberFormat("en-US");

/** "1,284 ₪" — latin digits in both languages, as used in official documents. */
/* Wrapped in an LTR isolate so "1,284 ₪" always reads number-then-symbol,
   even inside an RTL paragraph. */
export const money = (n) => `<span class="amt">${NF.format(Math.round(Number(n) || 0))} ₪</span>`;

export const num = (n) => NF.format(Math.round(Number(n) || 0));

export function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(getLang() === "ar" ? "ar-EG" : "en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    numberingSystem: "latn",
  }).format(d);
}

export function fmtDateTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }).format(d);
  return `${fmtDate(iso)} · ${time}`;
}

export const param = (name) => new URLSearchParams(window.location.search).get(name) || "";
