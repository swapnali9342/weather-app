/* ===== pages/today.js — Home dashboard ===== */
(function (App) {
  // Position of a point along the sun's curved path (t from 0 to 1)
  function arcPoint(t) {
    const p0 = { x: 20, y: 150 }, p1 = { x: 300, y: -10 }, p2 = { x: 580, y: 150 };
    const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    return { x: a * p0.x + b * p1.x + c * p2.x, y: a * p0.y + b * p1.y + c * p2.y };
  }

  function heroHtml(d) {
    const c = d.current;
    return `
      <section class="hero">
        <div class="chip">${App.icon('pin')} ${App.escape(d.city.name)}, ${App.escape(d.city.country)}</div>
        <div class="hero-temp">${App.units.temp(c.temp)}</div>
        <div class="hero-cond">${App.condLabel(c.cond)}</div>
        <div class="muted">H:${App.units.temp(c.hi)} L:${App.units.temp(c.lo)} · Feels like ${App.units.temp(c.feelsLike)}</div>
      </section>`;
  }

  function hourlyHtml(d) {
    const hours = d.hourly.map((h, i) => `
      <div class="hour">
        <span class="muted">${i === 0 ? 'Now' : App.fmt.hour(h.time)}</span>
        ${App.condIcon(h.cond)}
        <span>${App.units.temp(h.temp)}</span>
      </div>`).join('');
    return `<section class="card"><div class="card-label">${App.icon('cloud')}<span>Next 24 hours</span></div><div class="hourly">${hours}</div></section>`;
  }

  function uvHtml(d) {
    const uv = d.daily[0].uv;
    const pos = Math.min(100, (uv / 11) * 100);
    return App.ui.card('UV index', 'sun', `
      <div class="stat-value">${uv.toFixed(1)}<small>${App.labels.uv(uv)}</small></div>
      <div class="uv-bar"><span class="uv-dot" style="left:${pos}%"></span></div>`);
  }

  function airHtml(d) {
    const a = d.airQuality;
    return App.ui.card('Air quality', 'leaf', `
      <div class="stat-value">${a.aqi}<small>${App.labels.aqi(a.aqi)}</small></div>
      <div class="stat-note">PM2.5 ${a.pm25} · PM10 ${a.pm10} µg/m³</div>`);
  }

  function sunHtml(d) {
    const s = d.sun;
    const t = Math.min(1, Math.max(0, (s.nowMinutes - s.sunrise) / (s.sunset - s.sunrise)));
    const dot = arcPoint(t);
    const showDot = s.nowMinutes > s.sunrise && s.nowMinutes < s.sunset;
    return `
      <section class="card">
        <div class="sun-top">
          <div><div class="card-label">${App.icon('sunrise', 'amber')}<span>Sunrise</span></div><div class="sun-time">${App.fmt.time(s.sunrise)}</div></div>
          <div class="right"><div class="card-label"><span>Sunset</span>${App.icon('sunset', 'amber')}</div><div class="sun-time">${App.fmt.time(s.sunset)}</div></div>
        </div>
        <svg class="sun-arc" viewBox="0 0 600 160" aria-hidden="true">
          <path d="M 20 150 Q 300 -10 580 150" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-dasharray="7 7"/>
          ${showDot ? `<circle cx="${dot.x}" cy="${dot.y}" r="7" fill="#f2a93b"/>` : ''}
        </svg>
      </section>`;
  }

  function weekHtml(d) {
    const week = d.daily.slice(0, 7);
    const min = Math.min(...week.map((x) => x.lo));
    const max = Math.max(...week.map((x) => x.hi));
    const rows = week.map((day, i) =>
      App.ui.weekRow(day, i === 0 ? 'Today' : App.fmt.weekday(day.date, 'short'), min, max)).join('');
    return `
      <section class="card">
        <div class="card-head"><span class="card-label">7-day forecast</span><a href="daily.html">See 16 days</a></div>
        ${rows}
      </section>`;
  }

  App.pages.today = async function () {
    const root = App.$('#app');
    root.innerHTML = '<p class="muted">Loading…</p>';
    try {
      const d = await App.api.getForecast(App.currentCity.get());
      root.innerHTML = `<div class="stack">
        ${heroHtml(d)}
        ${hourlyHtml(d)}
        <div class="grid-2">${uvHtml(d)}${airHtml(d)}</div>
        ${sunHtml(d)}
        ${weekHtml(d)}
      </div>`;
    } catch (err) {
      root.innerHTML = '<p class="muted">Could not load the forecast. Please try again.</p>';
    }
  };
})(window.App = window.App || {});
