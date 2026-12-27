{
  const container = document.querySelector('[data-contact-map]');
  if (container) {
    const base = new URL('../vendor/leaflet/', document.currentScript.src);
    const loadMap = () => Promise.all(['css', 'js'].map(type => new Promise((resolve, reject) => {
      const file = document.createElement(type === 'css' ? 'link' : 'script');
      file.onload = resolve;
      file.onerror = reject;
      if (type === 'css') {
        file.rel = 'stylesheet';
        file.href = new URL('leaflet.css', base);
      } else {
        file.src = new URL('leaflet.js', base);
      }
      document.head.append(file);
    })));
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
      try {
        await loadMap();
      } catch {
        return; // Keep the address and fallback visible when the map cannot load.
      }
      const view = container.querySelector('.contact-map__view');
      const address = [50.6661, 17.9273];
      const map = L.map(view, { scrollWheelZoom: false }).setView(address, 15);
      const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      });
      tiles.on('load', () => {
        if (view.querySelector('.leaflet-tile-loaded')) container.setAttribute('data-ready', '');
      });
      tiles.addTo(map);
      if ('ResizeObserver' in window) {
        const resize = new ResizeObserver(() => map.invalidateSize({ animate: false }));
        resize.observe(map.getContainer());
        map.once('unload', () => resize.disconnect());
      }
      L.marker(address, { alt: 'Sela Skin' }).bindTooltip('Sela Skin', { permanent: true }).addTo(map);
    }, { rootMargin: '500px' });
    observer.observe(container);
  }
}
