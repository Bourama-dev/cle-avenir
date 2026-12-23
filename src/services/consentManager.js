const GTM_ID = 'GTM-MVQ9TPFQ';
const METRICOOL_HASH = 'c3328d42186834b908b372e541ac7c09';
const STORAGE_KEY = 'cleavenir_cookie_prefs';
/** À changer si le texte ou les catégories du bandeau changent : le choix est alors redemandé. */
export const BANNER_VERSION = '1.0';
const VALIDITY_MONTHS = 6; // durée annoncée dans la politique des cookies

let gtmLoaded = false;
let metricoolLoaded = false;

export const consentManager = {
  /** Choix fait sur cet appareil, ou null s'il manque, est trop ancien ou concerne un autre bandeau. */
  readChoice() {
    try {
      const choice = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const expiry = new Date(choice?.savedAt);
      expiry.setMonth(expiry.getMonth() + VALIDITY_MONTHS);
      return choice?.version === BANNER_VERSION && expiry > new Date() ? choice : null;
    } catch (e) {
      return null;
    }
  },

  /** Garde le choix sur l'appareil et l'applique. */
  saveChoice(prefs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...prefs, version: BANNER_VERSION, savedAt: new Date().toISOString(),
      }));
    } catch (e) { /* stockage indisponible : le choix vaut pour cette visite */ }
    this.applyConsent(prefs);
  },

  /** Accord retiré alors que des traceurs tournent : efface leurs cookies et recharge la page. */
  stopTrackers() {
    if (!gtmLoaded && !metricoolLoaded) return;
    const domain = window.location.hostname.split('.').slice(-2).join('.');
    document.cookie.split(';').map((c) => c.split('=')[0].trim())
      .filter((name) => /^_(ga|gid|gat)/.test(name))
      .forEach((name) => ['', `;domain=.${domain}`].forEach((d) => {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${d}`;
      }));
    window.location.reload();
  },

  // Called on app start — reads saved preferences and loads trackers if consented
  initFromStorage() {
    const choice = this.readChoice();
    if (choice) this.applyConsent(choice);
  },

  // Vrai si l'utilisateur a accepté les cookies de mesure d'audience
  hasAnalyticsConsent() {
    return !!this.readChoice()?.analytics;
  },

  applyConsent(prefs) {
    try {
      window.dispatchEvent(new CustomEvent('cleavenir:consent', { detail: { analytics: !!prefs?.analytics } }));
    } catch (e) { /* non bloquant */ }
    if (prefs?.analytics) {
      this.loadGTM();
      this.loadMetricool();
    }
  },

  loadGTM() {
    if (gtmLoaded) return;
    gtmLoaded = true;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);

    // noscript fallback
    const noscript = document.createElement('noscript');
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`;
    iframe.height = '0';
    iframe.width = '0';
    iframe.style.cssText = 'display:none;visibility:hidden';
    noscript.appendChild(iframe);
    document.body.insertBefore(noscript, document.body.firstChild);
  },

  loadMetricool() {
    if (metricoolLoaded) return;
    metricoolLoaded = true;

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://tracker.metricool.com/resources/be.js';
    script.onload = () => {
      if (window.beTracker) {
        window.beTracker.t({ hash: METRICOOL_HASH });
      }
    };
    document.head.appendChild(script);
  }
};
