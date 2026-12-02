/* ===== pages/daily.js — 16-day forecast ===== */
(function (App) {
  App.pages.daily = async function () {
    const root = App.$('#app');
    root.innerHTML = '<p class="muted">Loading…</p>';
    try {
      const d = await App.api.getForecast(App.currentCity.get());
      root.innerHTML = `
        <header class="page-header">
          <h1>16-day forecast</h1>
          <p class="subtitle">${App.escape(d.city.name)}, ${App.escape(d.city.country)}</p>
        </header>
        <div class="stack" id="dayList">${d.daily.map((day, i) => App.ui.dailyCard(day, i)).join('')}</div>`;

      // Click (or Enter/Space) on a day to open or close its details
      const list = App.$('#dayList');
      const toggle = (card) => {
        const open = card.classList.toggle('open');
        card.setAttribute('aria-expanded', open);
      };
      list.addEventListener('click', (e) => { const c = e.target.closest('.daily-card'); if (c) toggle(c); });
      list.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const c = e.target.closest('.daily-card');
        if (c) { e.preventDefault(); toggle(c); }
      });
    } catch (err) {
      root.innerHTML = '<p class="muted">Could not load the forecast. Please try again.</p>';
    }
  };
})(window.App = window.App || {});
