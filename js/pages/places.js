/* ===== pages/places.js — search cities, favourites, current location ===== */
(function (App) {
  App.pages.places = async function () {
    const root = App.$('#app');
    root.innerHTML = `
      <header class="page-header">
        <h1>Places</h1>
        <p class="subtitle">Search any city in the world</p>
      </header>
      <label class="search-box">${App.icon('search')}
        <input id="cityInput" type="search" placeholder="Search city…" autocomplete="off" aria-label="Search city">
      </label>
      <button type="button" class="action-btn" id="locateBtn">${App.icon('locate')}<span>Use my current location</span></button>
      <p class="status" id="status" role="status"></p>
      <div id="results"></div>`;

    const input = App.$('#cityInput');
    const results = App.$('#results');
    const status = App.$('#status');
    let favourites = await App.api.getFavourites();
    let found = [];
    let timer;

    const isFav = (city) => favourites.some((f) => f.id === city.id);

    // Draw either the search results or the favourites list
    function draw() {
      const query = input.value.trim();
      const list = query ? found : favourites;
      const title = query ? 'Results' : 'Favourites';
      const empty = query ? 'No cities found.' : 'No favourites yet. Search a city and tap the star.';
      results.innerHTML = `<section class="card"><div class="card-label"><span>${title}</span></div>
        <div style="margin-top:8px">${list.length ? list.map((c) => App.ui.cityRow(c, isFav(c))).join('') : `<p class="empty">${empty}</p>`}</div></section>`;
    }

    function openCity(city) {
      App.currentCity.set(city);
      window.location.href = 'index.html';
    }

    // Search as you type (small delay so we do not search on every key)
    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(async () => {
        found = input.value.trim() ? await App.api.searchCities(input.value) : [];
        draw();
      }, 200);
    });

    // Click a row to open it; click the star to save or remove it
    results.addEventListener('click', async (e) => {
      const star = e.target.closest('[data-star]');
      const row = e.target.closest('.list-item');
      if (!row) return;
      const pool = found.concat(favourites);
      const city = pool.find((c) => c.id === row.dataset.id);
      if (!city) return;
      if (star) {
        favourites = await App.api.toggleFavourite(city);
        draw();
      } else {
        openCity(city);
      }
    });
    results.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const row = e.target.closest('.list-item');
      if (!row || e.target.closest('[data-star]')) return;
      const city = found.concat(favourites).find((c) => c.id === row.dataset.id);
      if (city) openCity(city);
    });

    // Browser location
    App.$('#locateBtn').addEventListener('click', () => {
      if (!navigator.geolocation) { status.textContent = 'Location is not supported in this browser.'; return; }
      status.textContent = 'Finding your location…';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          openCity({ id: 'current', name: 'Current location', country: `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`,
            lat: latitude, lon: longitude, offset: 0 });
        },
        () => { status.textContent = 'Could not get your location. Please allow location access and try again.'; },
        { timeout: 10000 }
      );
    });

    draw();
  };
})(window.App = window.App || {});
