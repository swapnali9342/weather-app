/* ===== utils.js — small helpers shared by every page ===== */
(function (App) {
  App.pages = App.pages || {};

  // Short DOM helpers
  App.$ = (sel, root = document) => root.querySelector(sel);
  App.$$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  App.escape = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // localStorage wrapper (safe if storage is blocked)
  App.storage = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    }
  };

  // User settings: temperature unit and wind unit
  const DEFAULTS = { temp: 'C', wind: 'kmh' };
  App.settings = {
    get() { return Object.assign({}, DEFAULTS, App.storage.get('wx.settings', {})); },
    set(key, value) {
      const s = App.settings.get();
      s[key] = value;
      App.storage.set('wx.settings', s);
    }
  };

  // Data is always stored in °C and km/h. These convert for display only.
  App.units = {
    temp(c) {
      const f = App.settings.get().temp === 'F';
      return Math.round(f ? (c * 9) / 5 + 32 : c) + '°';
    },
    wind(kmh) {
      const mph = App.settings.get().wind === 'mph';
      return mph ? Math.round(kmh * 0.621371) + ' mph' : Math.round(kmh) + ' km/h';
    }
  };

  // Date / time formatting
  App.fmt = {
    weekday(date, style = 'long') { return date.toLocaleDateString('en-US', { weekday: style }); },
    shortDate(date) { return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); },
    time(minutes) {
      const h = Math.floor(minutes / 60), m = minutes % 60;
      return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
    },
    hour(date) { const h = date.getHours(); return `${((h + 11) % 12) + 1} ${h >= 12 ? 'PM' : 'AM'}`; }
  };

  // The city the user is currently looking at (remembered between pages)
  App.currentCity = {
    get() { return App.storage.get('wx.city', App.mock.cities[0]); },
    set(city) { App.storage.set('wx.city', city); }
  };

  // Words for UV and air quality numbers
  App.labels = {
    uv(v) { return v < 3 ? 'Low' : v < 6 ? 'Moderate' : v < 8 ? 'High' : v < 11 ? 'Very high' : 'Extreme'; },
    aqi(v) {
      return v <= 50 ? 'Good' : v <= 100 ? 'Moderate' : v <= 150 ? 'Unhealthy for some'
        : v <= 200 ? 'Unhealthy' : v <= 300 ? 'Very unhealthy' : 'Hazardous';
    }
  };
})(window.App = window.App || {});
