(function (App) {
  const USE_MOCK = false;
  const API_BASE = "http://localhost:5000/api";

  async function request(path, options = {}) {
    const response = await fetch(API_BASE + path, options);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "API request failed");
    }

    return result.data;
  }

  function normalizeCity(city) {
    return {
      id: city._id || `${city.latitude}-${city.longitude}`,
      name: city.name || city.cityName,
      country: city.country,
      lat: Number(city.latitude ?? city.lat),
      lon: Number(city.longitude ?? city.lon),
      latitude: Number(city.latitude ?? city.lat),
      longitude: Number(city.longitude ?? city.lon),
    };
  }

  function weatherCondition(code) {
    if (code === 0) return "clear";
    if ([1, 2].includes(code)) return "partly";
    if (code === 3 || [45, 48].includes(code)) return "overcast";

    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
      return "rain";
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) return "overcast";
    if ([95, 96, 99].includes(code)) return "rain";

    return "overcast";
  }
  function timeToMinutes(dateTime) {
    const date = new Date(dateTime);
    return date.getHours() * 60 + date.getMinutes();
  }

  function formatForecast(raw, city) {
    const current = raw.current;
    const daily = raw.daily;
    const hourly = raw.hourly;

    const formattedDaily = daily.time.map((date, i) => ({
      date: new Date(`${date}T12:00:00`),
      hi: daily.temperature_2m_max[i],
      lo: daily.temperature_2m_min[i],
      cond: weatherCondition(daily.weather_code[i]),
      sunrise: timeToMinutes(daily.sunrise[i]),
      sunset: timeToMinutes(daily.sunset[i]),
      rain: daily.precipitation_probability_max[i] ?? 0,
      rainfall: daily.precipitation_sum?.[i] ?? 0,
      wind: daily.wind_speed_10m_max?.[i] ?? 0,
      uv: daily.uv_index_max?.[i] ?? 0,
    }));

    const formattedHourly = hourly.time.slice(0, 24).map((time, i) => ({
      time: new Date(time),
      temp: hourly.temperature_2m[i],
      cond: weatherCondition(hourly.weather_code[i]),
    }));

    const today = formattedDaily[0];

    return {
      city,
      current: {
        temp: current.temperature_2m,
        feelsLike: current.apparent_temperature,
        cond: weatherCondition(current.weather_code),
        hi: today.hi,
        lo: today.lo,
        humidity: current.relative_humidity_2m,
        wind: current.wind_speed_10m,
      },
      hourly: formattedHourly,
      daily: formattedDaily,
      airQuality: App.mock.airQuality,
      sun: {
        sunrise: today.sunrise,
        sunset: today.sunset,
      },
    };
  }

  App.api = {
    async searchCities(query) {
      const result = await request(
        `/weather/search?city=${encodeURIComponent(query)}`,
      );

      return result.map(normalizeCity);
    },

    async getForecast(city) {
      const raw = await request(
        `/weather?latitude=${city.lat}&longitude=${city.lon}`,
      );

      return formatForecast(raw, city);
    },

    async getFavourites() {
      const locations = await request("/locations");
      return locations.map(normalizeCity);
    },

    async toggleFavourite(city) {
      const favourites = await App.api.getFavourites();

      const existing = favourites.find(
        (item) =>
          item.id === city.id ||
          (item.name.toLowerCase() === city.name.toLowerCase() &&
            item.country.toLowerCase() === city.country.toLowerCase()),
      );

      if (existing) {
        await request(`/locations/${existing.id}`, {
          method: "DELETE",
        });
      } else {
        await request("/locations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cityName: city.name,
            country: city.country,
            latitude: city.lat,
            longitude: city.lon,
          }),
        });
      }

      return App.api.getFavourites();
    },

// GET preferences from MongoDB
async getPreferences() {
    const data = await request("/preferences");

    return {
        temp: data.temperatureUnit === "Fahrenheit" ? "F" : "C",
        wind: data.windSpeedUnit === "mph" ? "mph" : "kmh"
    };
},

// UPDATE preferences in MongoDB
async updatePreferences(key, value) {
    const current = await request("/preferences");

    const updated = {
        temperatureUnit:
            key === "temp"
                ? (value === "F" ? "Fahrenheit" : "Celsius")
                : current.temperatureUnit,

        windSpeedUnit:
            key === "wind"
                ? (value === "mph" ? "mph" : "km/h")
                : current.windSpeedUnit,

        theme: current.theme
    };

    return request("/preferences", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updated)
    });
}

  };
})((window.App = window.App || {}));
