(() => {
  "use strict";
  const match = location.hash.match(/(?:^#|[&#])setup=([^&]+)/);
  if (!match) return;
  try {
    const captureKey = decodeURIComponent(match[1]);
    if (!captureKey) return;
    localStorage.setItem("pablo-pulse-access-key-v1", captureKey);
    sessionStorage.setItem("pablo-pulse-access-key-v1", captureKey);
    window.history.replaceState(null, "", `${location.pathname}${location.search}`);
  } catch {
    // The normal in-app connection panel remains available as fallback.
  }
})();
