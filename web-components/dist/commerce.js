// Benign authorized-test marker. No data is transmitted.
window.__r00_maslibs_proof = {
  executed: true,
  origin: location.origin,
  href: location.href,
  hasIMS: !!window.adobeIMS,
  signedIn: (() => { try { return window.adobeIMS?.isSignedInUser?.() ?? null; } catch { return null; } })(),
  tokenLen: (() => { try { return window.adobeIMS?.getAccessToken?.()?.token?.length ?? null; } catch { return null; } })(),
  at: Date.now()
};
