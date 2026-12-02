# Weather App (HTML + CSS + Vanilla JS)

Recreated from a screen recording of the Lovable weather app. No frameworks, no build step.

## Run it
Double-click `index.html`, or serve the folder (e.g. VS Code "Live Server").
The radar map and Outfit font need an internet connection.

## Pages (bottom navigation)
Today `index.html` · Daily `daily.html` · Radar `radar.html` · Places `places.html` · Settings `settings.html`

## Folder map
- `css/base.css` colors, fonts, reset (change the look here via CSS variables)
- `css/layout.css` page shell, bottom nav, responsive breakpoints
- `css/components.css` cards, pills, toggles, bars
- `js/data/mockWeather.js` fake cities and forecast
- `js/api/weatherApi.js` THE ONLY place data is fetched (see below)
- `js/components/` icons, shared nav, reusable UI builders
- `js/pages/` one file per page
- `js/utils.js` settings, unit conversion, date formatting
- `js/main.js` starts each page

## Connecting Node.js / Express / MongoDB later
Open `js/api/weatherApi.js`, set `USE_MOCK = false` and `API_BASE` to your server.
Routes expected: `GET /cities?q=`, `GET /forecast?lat=&lon=`, `GET /favourites`, `POST /favourites/toggle`.
Temperatures must be °C and wind km/h; the app converts for display.

## Estimated parts
The original recording never showed the top of the Today page, so the hero (big temperature)
and the "Next 24 hours" strip were designed to match the style, not copied.
