
const SavedLocation = require("../models/SavedLocation");

// GET all saved locations
const getLocations = async (req, res) => {
    try {
        const locations = await SavedLocation.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: locations });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST a new saved location
const addLocation = async (req, res) => {
    try {
        const { cityName, country, latitude, longitude } = req.body;

        if (!cityName || !country || latitude == null || longitude == null) {
            return res.status(400).json({
                success: false,
                message: "All location fields are required"
            });
        }

        const existing = await SavedLocation.findOne({
            cityName: { $regex: `^${cityName}$`, $options: "i" },
            country: { $regex: `^${country}$`, $options: "i" }
        });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: "Location already saved"
            });
        }

        const location = await SavedLocation.create({
            cityName, country, latitude, longitude
        });

        res.status(201).json({ success: true, data: location });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// DELETE a saved location
const deleteLocation = async (req, res) => {
    try {
        const location = await SavedLocation.findByIdAndDelete(req.params.id);

        if (!location) {
            return res.status(404).json({
                success: false,
                message: "Location not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Location deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

module.exports = { getLocations, addLocation, deleteLocation };
