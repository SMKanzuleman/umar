const FP_CDN = 'https://esm.run/@fingerprintjs/fingerprintjs@5';
const SESSION_FLAG = 'umarat_visit_logged';

function renderCount(count) {
  const el = document.getElementById('visitor-count');
  if (el && typeof count === 'number') {
    el.textContent = count.toLocaleString();
  }
}

async function trackAndShowVisitors() {
  try {
    if (sessionStorage.getItem(SESSION_FLAG)) {
      const res = await fetch('/api/track');
      const data = await res.json();
      renderCount(data.uniqueVisitors);
      return;
    }

    const FingerprintJS = await import(FP_CDN);
    const fp = await FingerprintJS.load();
    const result = await fp.get();

    sessionStorage.setItem(SESSION_FLAG, result.visitorId);

    const res = await fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        visitorId: result.visitorId,
        page: window.location.pathname,
        referrer: document.referrer || 'direct',
        platform: result.components.platform?.value || 'unknown',
        screen: `${window.screen.width}x${window.screen.height}`,
        timezone: result.components.timezone?.value || 'unknown',
        language: navigator.language || 'en'
      })
    });

    const data = await res.json();
    renderCount(data.uniqueVisitors);
  } catch {
    try {
      const res = await fetch('/api/track');
      const data = await res.json();
      renderCount(data.uniqueVisitors);
    } catch {}
  }
}

function scheduleVisitTracking() {
  const trigger = () => {
    setTimeout(() => {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => trackAndShowVisitors(), { timeout: 4000 });
      } else {
        trackAndShowVisitors();
      }
    }, 2500);
  };

  if (document.readyState === 'complete') {
    trigger();
  } else {
    window.addEventListener('load', trigger, { once: true });
  }
}

scheduleVisitTracking();
