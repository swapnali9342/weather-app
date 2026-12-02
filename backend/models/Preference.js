
const mongoose = require("mongoose");

const preferenceSchema = new mongoose.Schema(
    {
        temperatureUnit: {
            type: String,
            enum: ["Celsius", "Fahrenheit"],
            default: "Celsius"
        },
        windSpeedUnit: {
            type: String,
            default: "km/h"
        },
        theme: {
            type: String,
            enum: ["light", "dark"],
            default: "light"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Preference", preferenceSchema);
