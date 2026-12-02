/* ===== components/components.js — reusable UI pieces =====
   Each function returns an HTML string. Pages put the strings together. */
(function (App) {
  const ui = {};

  // A card with a small icon + label on top
  ui.card = (label, iconName, body, extraClass = '') => `
    <section class="card ${extraClass}">
      <div class="card-label">${App.icon(iconName)}<span>${label}</span></div>
      ${body}
    </section>`;

  // Small info box used in the Daily page
  ui.tile = (iconName, label, value) => `
    <div class="tile">
      <div class="card-label">${App.icon(iconName)}<span>${label}</span></div>
      <div class="value">${value}</div>
    </div>`;

  // Two-or-more option toggle, e.g. °C / °F. Wire it up with ui.bindSegmented.
  ui.segmented = (name, options, active) => `
    <div class="seg" data-seg="${name}">
      ${options.map((o) => `<button type="button" data-value="${o.value}"
        class="${o.value === active ? 'active' : ''}">${o.label}</button>`).join('')}
    </div>`;

  ui.bindSegmented = (root, onChange) => {
    App.$$('.seg', root).forEach((seg) => {
      seg.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        App.$$('button', seg).forEach((b) => b.classList.toggle('active', b === btn));
        onChange(seg.dataset.seg, btn.dataset.value);
      });
    });
  };

  // Colored bar showing a day's low-to-high range (values in °C)
  ui.rangeBar = (lo, hi, min, max) => {
    const span = max - min || 1;
    const left = ((lo - min) / span) * 100;
    const width = ((hi - lo) / span) * 100;
    return `<div class="range-track"><div class="range-fill" style="left:${left}%;width:${width}%"></div></div>`;
  };

  // One line in the 7-day forecast
  ui.weekRow = (day, label, min, max) => `
    <div class="week-row">
      <span>${label}</span>
      ${App.condIcon(day.cond)}
      <span class="lo">${App.units.temp(day.lo)}</span>
      ${ui.rangeBar(day.lo, day.hi, min, max)}
      <span>${App.units.temp(day.hi)}</span>
    </div>`;

  // One expandable day in the 16-day list
  ui.dailyCard = (day, index) => {
    const name = index === 0 ? 'Today' : App.fmt.weekday(day.date);
    return `
    <article class="card daily-card ${index === 0 ? 'open' : ''}" tabindex="0" role="button"
             aria-expanded="${index === 0}">
      <div class="daily-main">
        <div><div class="day-name">${name}</div><div class="day-date">${App.fmt.shortDate(day.date)}</div></div>
        <div class="day-cond">${App.condIcon(day.cond)}<span>${App.condLabel(day.cond)}</span></div>
        <div class="day-temps"><span class="blue">${day.rain}%</span><b>${App.units.temp(day.hi)}</b><span class="lo">${App.units.temp(day.lo)}</span></div>
      </div>
      <div class="detail-grid">
        ${ui.tile('drops', 'Rain chance', day.rain + '%')}
        ${ui.tile('cloud-rain', 'Rainfall', day.rainfall + ' mm')}
        ${ui.tile('wind', 'Max wind', App.units.wind(day.wind))}
        ${ui.tile('sun', 'UV index', day.uv.toFixed(1))}
        ${ui.tile('sunrise', 'Sunrise', App.fmt.time(day.sunrise))}
        ${ui.tile('sunset', 'Sunset', App.fmt.time(day.sunset))}
      </div>
    </article>`;
  };

  // A city line in Places (search results and favourites)
  ui.cityRow = (city, isFav) => `
    <div class="list-item" data-id="${App.escape(city.id)}" tabindex="0" role="button">
      ${App.icon('pin')}
      <div class="grow"><div class="name">${App.escape(city.name)}</div><div class="country">${App.escape(city.country)}</div></div>
      <button type="button" class="star-btn ${isFav ? 'active' : ''}" data-star="${App.escape(city.id)}"
              aria-label="${isFav ? 'Remove from' : 'Add to'} favourites">${App.icon('star')}</button>
    </div>`;

  App.ui = ui;
})(window.App = window.App || {});
