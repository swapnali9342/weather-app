# Weather App

A full-stack weather application that provides current weather information, hourly forecasts, a 7-day forecast, city search, saved locations, and interactive weather maps.

The frontend is built using HTML, CSS, and JavaScript. The backend uses Node.js and Express.js, with MongoDB for storing saved locations and application preferences.

## Features

- Current weather conditions and temperature
- Hourly weather forecast
- 7-day weather forecast
- City search using geographical coordinates
- Saved locations with add and delete functionality
- Interactive weather map with Rain, Wind, Temperature, and Clouds layers
- Temperature unit selection (Celsius and Fahrenheit)
- Wind speed unit preferences
- Persistent storage of locations and preferences using MongoDB

## Technologies Used

**Frontend**
- HTML5
- CSS3
- Vanilla JavaScript

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB
- Mongoose

**External Services**
- Open-Meteo API for weather forecasts and city geocoding
- Windy for interactive weather maps

## Project Structure

```text
weather-app/
│
├── index.html
├── daily.html
├── radar.html
├── places.html
├── settings.html
│
├── css/
├── js/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd weather-app
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/weatherAppDB
```

Make sure MongoDB is installed and running on your system.

### 5. Start the backend server

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 6. Run the frontend

Open the project in VS Code and launch `index.html` using Live Server.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/weather` | Get weather forecast |
| GET | `/api/weather/search?city=Pune` | Search for cities |
| GET | `/api/locations` | Get saved locations |
| POST | `/api/locations` | Add a saved location |
| DELETE | `/api/locations/:id` | Delete a saved location |
| GET | `/api/preferences` | Get application preferences |
| PUT | `/api/preferences` | Update application preferences |

## External APIs

- Open-Meteo: https://open-meteo.com/
- Windy: https://www.windy.com/

## Security

- Environment variables are stored in `.env`.
- Sensitive configuration files are excluded using `.gitignore`.
- `node_modules` is not included in the repository.
- `.env.example` provides the required environment variable structure.

## Future Improvements

- Integrate real air-quality data.
- Add user authentication.
- Implement weather alerts.
- Deploy the application with a hosted database.
- Improve error handling and application performance.

## Author

**Swapnali Sujit Hajare**

GitHub: https://github.com/swapnali9342
