/* ===== data/mockWeather.js — fake data used until a real backend exists ===== */
(function (App) {
  // "offset" shifts the Pune temperatures so other cities look different
  const cities = [
    { id: 'pune', name: 'Pune', country: 'India', lat: 18.5204, lon: 73.8567, offset: 0 },
    { id: 'mumbai', name: 'Mumbai', country: 'India', lat: 19.076, lon: 72.8777, offset: 2 },
    { id: 'delhi', name: 'Delhi', country: 'India', lat: 28.6139, lon: 77.209, offset: -3 },
    { id: 'bengaluru', name: 'Bengaluru', country: 'India', lat: 12.9716, lon: 77.5946, offset: -4 },
    { id: 'hyderabad', name: 'Hyderabad', country: 'India', lat: 17.385, lon: 78.4867, offset: 1 },
    { id: 'chennai', name: 'Chennai', country: 'India', lat: 13.0827, lon: 80.2707, offset: 3 },
    { id: 'kolkata', name: 'Kolkata', country: 'India', lat: 22.5726, lon: 88.3639, offset: 0 },
    { id: 'ahmedabad', name: 'Ahmedabad', country: 'India', lat: 23.0225, lon: 72.5714, offset: 2 },
    { id: 'jaipur', name: 'Jaipur', country: 'India', lat: 26.9124, lon: 75.7873, offset: -2 },
    { id: 'nagpur', name: 'Nagpur', country: 'India', lat: 21.1458, lon: 79.0882, offset: 1 },
    { id: 'dubai', name: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708, offset: 5 },
    { id: 'singapore', name: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198, offset: 1 },
    { id: 'london', name: 'London', country: 'United Kingdom', lat: 51.5072, lon: -0.1276, offset: -20 },
    { id: 'paris', name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522, offset: -19 },
    { id: 'newyork', name: 'New York', country: 'United States', lat: 40.7128, lon: -74.006, offset: -20 },
    { id: 'tokyo', name: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503, offset: -14 },
    { id: 'sydney', name: 'Sydney', country: 'Australia', lat: -33.8688, lon: 151.2093, offset: -4 }
  ];

  // 16 days of Pune weather (values read from the original app's screens)
  const row = (cond, hi, lo) => ({ cond, hi, lo, rain: 0, rainfall: 0, wind: 11, uv: 6.0 });
  const baseDaily = [
    row('overcast', 29, 19), row('overcast', 29, 18), row('overcast', 29, 16), row('overcast', 31, 17),
    row('partly', 33, 19), row('clear', 32, 20), row('clear', 32, 20), row('clear', 33, 19),
    row('clear', 33, 18), row('clear', 33, 18), row('clear', 33, 18), row('clear', 33, 18),
    row('clear', 33, 18), row('clear', 33, 17), row('clear', 33, 18), row('partly', 32, 18)
  ];

  App.mock = {
    cities,
    baseDaily,
    sun: { sunrise: 6 * 60 + 49, sunset: 17 * 60 + 56 },   // minutes after midnight
    airQuality: { aqi: 142, pm25: 50.4, pm10: 51.9 }
  };
})(window.App = window.App || {});
