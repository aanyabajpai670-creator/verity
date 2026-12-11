(() => {
  function followLegacyLink() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    const match = /^#(\/(?:[a-z0-9-]+\/)*[a-z0-9-]*)(#[a-z0-9-]+)?$/i.exec(location.hash);
    if (!match) return;
    const path = match[1].replace(/\/$/, '') || '/';
    const landmark = match[2] || '';
    if (path === '/' && !landmark) {
      history.replaceState(null, '', '/' + location.search);
    } else {
      location.replace(path + location.search + landmark);
    }
  }

  followLegacyLink();
  addEventListener('hashchange', followLegacyLink);
})();
