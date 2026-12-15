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
  if (document.referrer) {
    const host = new URL(document.referrer).hostname;
    const name = Object.keys(sources).find(d => host === d || host.endsWith('.' + d));
    source = host === location.hostname ? 'Internal' : sources[name] || 'Other';
  }
  const page = location.pathname === '/index.html' ? '/' : location.pathname;
  fetch(endpoint, {method:'POST',body:page+'|'+source,mode:'cors',
    credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(() => {});
})();
