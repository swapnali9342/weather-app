

const mongoose = require("mongoose");

const savedLocationSchema = new mongoose.Schema(
    {
        cityName: {
            type: String,
            required: true,
            trim: true
        },
        country: {
            type: String,
            required: true
        },
        latitude: {
            type: Number,
            required: true
        },
        longitude: {
            type: Number,
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("SavedLocation", savedLocationSchema);
