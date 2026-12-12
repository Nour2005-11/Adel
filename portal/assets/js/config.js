/* ==========================================================================
   عَد ل — بوابة المتبرع · Runtime configuration
   Leave empty to run on the curated demo data. Set it to the API origin to
   read cases, pledges and tracking from the Laravel backend, e.g.:
   window.ADL_PORTAL_API = "https://adl-backend-80a1.onrender.com/api/v1";
   ========================================================================== */
/* A ?api=... parameter wins, so one published build can be pointed at any
   backend during a presentation without rebuilding:
   https://…/portal/?api=https://api.example.org/api/v1 */
const apiOverride = new URLSearchParams(window.location.search).get("api");
window.ADL_PORTAL_API = apiOverride || window.ADL_PORTAL_API || "";

/* Where partner organisations sign in (the operations system). */
window.ADL_OPS_URL = window.ADL_OPS_URL || "https://nour2005-11.github.io/Adel/";
