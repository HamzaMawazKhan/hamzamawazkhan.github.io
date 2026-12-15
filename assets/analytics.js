// Stats4U's invisible image counter. Only the public counter ID belongs here.
(() => {
  if (location.origin !== 'https://hamzamawazkhan.github.io' ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  let source = '';
  if (document.referrer) {
    const referrer = new URL(document.referrer);
    if (['https:', 'http:'].includes(referrer.protocol)) source = referrer.origin;
  }

  const params = new URLSearchParams({
    action: 'pic',
    s4uid: '8829911450',
    s4ustyleid: '980',
    url: location.origin + location.pathname,
    sndref: source,
    nocache: Math.random().toString()
  });
  const counter = new Image();
  counter.referrerPolicy = 'origin';
  counter.src = 'https://www.stats4u.net/index.php?' + params;
})();
