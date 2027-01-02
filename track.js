// Campaign source and measurement. Nothing here loads an outside tracker until its ID is filled in config.js.
const S7 = (() => {
  const q = new URLSearchParams(location.search), clean = s => (s || '').replace(/[^\w .-]/g, '').slice(0, 60);
  let from = ['utm_source', 'utm_campaign', 'utm_content'].map(k => clean(q.get(k))).filter(Boolean).join(' / ');
  try { from ? sessionStorage.setItem('s7from', from) : from = sessionStorage.getItem('s7from') || ''; } catch {}
  const no = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const ga = !no && /^G-[A-Z0-9]+$/.test(SITE.ga4 || ''), px = !no && /^\d{8,}$/.test(SITE.metaPixel || '');
  const add = src => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); };
  if (ga) { window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', SITE.ga4); add('https://www.googletagmanager.com/gtag/js?id=' + SITE.ga4); }
  if (px) { const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); }; window._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = []; add('https://connect.facebook.net/en_US/fbevents.js'); fbq('init', SITE.metaPixel); fbq('track', 'PageView'); }
  // Names used in Google Analytics, and the matching Meta event.
  const meta = { generate_lead: 'Lead', email_opened: 'Contact', merch_pick: 'AddToWishlist', add_to_cart: 'AddToCart' };
  const track = (name, more = {}) => {
    if (ga) gtag('event', name, more);
    if (px) meta[name] ? fbq('track', meta[name], more) : fbq('trackCustom', name, more);
  };
  addEventListener('click', e => {
    const a = e.target.closest('a[href],button'); if (!a) return; const h = a.getAttribute('href') || '';
    if (/google\.com\/maps/.test(h)) track('directions'); else if (/calendar|\.ics/.test(h)) track('calendar_add');
    else if (/^mailto:/.test(h)) track('email_opened'); else if (a.dataset.track !== undefined) track('listen'); else if (a.classList.contains('voteup')) track('song_vote');
  }, true);
  return { from, track, on: ga || px };
})();
