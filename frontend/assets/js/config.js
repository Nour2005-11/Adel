/* ==========================================================================
   ADL — Runtime API configuration
   Local development talks to the Laravel server running on this machine.
   The deployed site talks to the backend hosted on Railway (or any host).

   After deploying the backend, replace PROD_API_URL with its public address,
   for example: "https://adl-backend.up.railway.app/api/v1"
   ========================================================================== */

const PROD_API_URL = "https://REPLACE-WITH-YOUR-BACKEND.up.railway.app/api/v1";

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "0.0.0.0"];
const isLocal = LOCAL_HOSTS.includes(location.hostname) || location.protocol === "file:";

window.ADL_API_URL = isLocal ? "http://127.0.0.1:8000/api/v1" : PROD_API_URL;
