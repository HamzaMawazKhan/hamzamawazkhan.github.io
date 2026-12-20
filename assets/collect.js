// Install only after configuring an owner-operated HTTPS endpoint.
(() => {
  const endpoint = document.currentScript.dataset.endpoint;
  if (!endpoint || !endpoint.startsWith('https://') ||
      location.origin !== 'https://hamzamawazkhan.github.io' ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const sources = {
    'google.com':'Google', 'linkedin.com':'LinkedIn', 'lnkd.in':'LinkedIn',
    'github.com':'GitHub', 'bing.com':'Bing', 'reddit.com':'Reddit',
    'x.com':'X', 't.co':'X', 'chatgpt.com':'ChatGPT'
  };
  let source = 'Direct or unknown';
  let referral = '';
  try {
    const url = new URL(document.referrer);
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      const host = url.hostname;
      referral = url.origin + (url.pathname.length <= 512 ? url.pathname : '');
      const name = Object.keys(sources).find(d => host === d || host.endsWith('.' + d));
      source = host === location.hostname ? 'Internal' : sources[name] || 'Other';
    }
  } catch { /* Direct or withheld referral. */ }
  const page = location.pathname === '/index.html' ? '/' : location.pathname;
  // Share only a UTC date across tabs, never a browser identifier.
  const key = 'hmk.lastCountedDay';
  async function count() {
    const today = new Date().toISOString().slice(0, 10);
    let status = 'repeat';
    try {
      if (localStorage.getItem(key) !== today) {
        localStorage.setItem(key, today);
        status = localStorage.getItem(key) === today ? 'new' : 'unavailable';
      }
    } catch { status = 'unavailable'; }
    try {
      const response = await fetch(endpoint, {
        method: 'POST', body: page + '|' + source + '|' + status + (referral ? '|' + referral : ''),
        mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true
      });
      if (response.ok) return;
    } catch { /* Allow the next page to retry a failed first visit. */ }
    try {
      if (status === 'new' && localStorage.getItem(key) === today) localStorage.removeItem(key);
    } catch { /* Storage may have been disabled. */ }
  }
  // Serialize simultaneous first visits from separate tabs when supported.
  try {
    if (navigator.locks) navigator.locks.request(key, count).catch(count);
    else count();
  } catch { count(); }
})();
