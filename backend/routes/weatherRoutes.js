

const express = require("express");
const router = express.Router();

const {
    getWeather,
    searchCity
} = require("../controllers/weatherController");

router.get("/", getWeather);
router.get("/search", searchCity);

module.exports = router;
