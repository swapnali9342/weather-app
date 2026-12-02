/* ===== main.js — starts every page =====
   Each HTML page has <body data-page="today"> (or daily, radar, ...).
   We draw the shared navigation, then run that page's function.        */
document.addEventListener('DOMContentLoaded', function () {
  const page = document.body.dataset.page;
  App.renderNav(page);
  if (App.pages[page]) App.pages[page]();
});
