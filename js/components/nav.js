/* ===== components/nav.js — the shared bottom navigation ===== */
(function (App) {
  // To add or rename a tab, change only this list.
  const TABS = [
    { id: 'today', href: 'index.html', label: 'Today', icon: 'home' },
    { id: 'daily', href: 'daily.html', label: 'Daily', icon: 'calendar' },
    { id: 'radar', href: 'radar.html', label: 'Radar', icon: 'map' },
    { id: 'places', href: 'places.html', label: 'Places', icon: 'pin' },
    { id: 'settings', href: 'settings.html', label: 'Settings', icon: 'settings' }
  ];

  App.renderNav = function (activeId) {
    const links = TABS.map((t) => `
      <a class="nav-item ${t.id === activeId ? 'active' : ''}" href="${t.href}"
         ${t.id === activeId ? 'aria-current="page"' : ''}>
        ${App.icon(t.icon)}<span>${t.label}</span>
      </a>`).join('');
    const nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.setAttribute('aria-label', 'Main');
    nav.innerHTML = links;
    document.body.appendChild(nav);
  };
})(window.App = window.App || {});
