{
  const container = document.querySelector('[data-contact-map]');
  if (container && window.L) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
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
    });
    observer.observe(container);
  }
}
