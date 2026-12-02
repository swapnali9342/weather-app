

const getWeather = async (req, res) => {
    try {
        const { latitude, longitude } = req.query;

        if (latitude == null || longitude == null ||
            !Number.isFinite(Number(latitude)) ||
            !Number.isFinite(Number(longitude)) ||
            Number(latitude) < -90 || Number(latitude) > 90 ||
            Number(longitude) < -180 || Number(longitude) > 180) {
            return res.status(400).json({
                success: false,
                message: "Valid latitude and longitude are required"
            });
        }

        const params = new URLSearchParams({
            latitude,
            longitude,
            current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
            hourly: "temperature_2m,precipitation_probability,weather_code",
            daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max",
            timezone: "auto",
            forecast_days: "7"
        });

        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?${params}`
        );

        if (!response.ok) {
            throw new Error("Weather API request failed");
        }

        const data = await response.json();

        res.status(200).json({
            success: true,
            data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Search city by name
const searchCity = async (req, res) => {
    try {
        const { city } = req.query;

        if (!city || !city.trim()) {
            return res.status(400).json({
                success: false,
                message: "City name is required"
            });
        }

        const params = new URLSearchParams({
            name: city.trim(),
            count: "5",
            language: "en",
            format: "json"
        });

        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?${params}`
        );

        if (!response.ok) {
            throw new Error("City search failed");
        }

        const data = await response.json();

        res.status(200).json({
            success: true,
            data: data.results || []
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getWeather, searchCity };
