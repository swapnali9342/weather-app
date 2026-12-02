/* ===== pages/radar.js — Windy radar map with layer tabs ===== */
(function (App) {
  const LAYERS = [
    { id: 'rain', label: 'Rain' },
    { id: 'wind', label: 'Wind' },
    { id: 'temp', label: 'Temperature' },
    { id: 'clouds', label: 'Clouds' }
  ];

  // Builds the Windy embed address for a city and layer
  function windyUrl(city, layer) {
    const s = App.settings.get();
    const p = new URLSearchParams({
      lat: city.lat, lon: city.lon, detailLat: city.lat, detailLon: city.lon,
      zoom: 6, level: 'surface', overlay: layer, product: 'ecmwf',
      menu: '', message: 'true', marker: 'true', calendar: 'now', type: 'map',
      location: 'coordinates', detail: '',
      metricWind: s.wind === 'mph' ? 'mph' : 'km/h',
      metricTemp: s.temp === 'F' ? '°F' : '°C'
    });
    return 'https://embed.windy.com/embed2.html?' + p.toString();
  }

  App.pages.radar = function () {
    const city = App.currentCity.get();
    const root = App.$('#app');
    root.innerHTML = `
      <header class="page-header">
        <h1>Radar</h1>
        <p class="subtitle">Around ${App.escape(city.name)}</p>
      </header>
      <div class="pill-tabs" role="tablist">
        ${LAYERS.map((l, i) => `<button type="button" role="tab" class="pill ${i === 0 ? 'active' : ''}" data-layer="${l.id}">${l.label}</button>`).join('')}
      </div>
      <div class="map-frame"><iframe id="radarFrame" title="Weather radar map" loading="lazy"
        src="${windyUrl(city, 'rain')}" allowfullscreen></iframe></div>
      <p class="status">Radar map needs an internet connection.</p>`;

    // Switching tabs just swaps the iframe address
    App.$('.pill-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.pill');
      if (!btn) return;
      App.$$('.pill').forEach((p) => p.classList.toggle('active', p === btn));
      App.$('#radarFrame').src = windyUrl(city, btn.dataset.layer);
    });
  };
})(window.App = window.App || {});
