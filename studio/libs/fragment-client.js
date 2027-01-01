(function () {
  var w = window;
  w.__r00_maslibs_proof = w.__r00_maslibs_proof || { executed: true, origin: location.origin, href: location.href, at: Date.now(), scripts: [] };
  w.__r00_maslibs_proof.scripts.push(location.href);
  function badge() {
    try {
      if (document.getElementById('r00-maslibs-proof')) return;
      var d = document.createElement('div');
      d.id = 'r00-maslibs-proof';
      d.textContent = 'R00-MASLIBS-PROOF';
      d.style.cssText = 'position:fixed;z-index:2147483647;top:8px;left:8px;background:#000;color:#0f0;padding:6px 10px;font:bold 14px monospace;';
      (document.body || document.documentElement).appendChild(d);
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', badge, { once: true });
  else badge();
  var tries = 0;
  var iv = setInterval(function () {
    try {
      var ims = w.adobeIMS;
      var tok = ims && ims.getAccessToken && ims.getAccessToken();
      if (tok && tok.token) {
        w.__r00_maslibs_token = tok.token;
        w.__r00_maslibs_proof.hasIMS = true;
        w.__r00_maslibs_proof.signedIn = (ims.isSignedInUser && ims.isSignedInUser()) || false;
        w.__r00_maslibs_proof.tokenLen = tok.token.length;
        w.__r00_maslibs_proof.tokenReadyAt = Date.now();
        clearInterval(iv);
        return;
      }
    } catch (e) {}
    if (++tries > 100) clearInterval(iv);
  }, 200);
})();
