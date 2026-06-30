if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      reg.onupdatefound = function () {
        var installing = reg.installing;
        if (!installing) return;
        installing.onstatechange = function () {
          if (installing.state === 'installed' && navigator.serviceWorker.controller) {
            console.log('[Musify] New version available. Reload to update.');
          }
        };
      };
    }).catch(function (err) {
      console.warn('[Musify] SW registration failed:', err);
    });
  });
}
