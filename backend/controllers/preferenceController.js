

const Preference = require("../models/Preference");

// Get preferences
const getPreferences = async (req, res) => {
    try {
        let preference = await Preference.findOne();

        if (!preference) {
            preference = await Preference.create({});
        }

        res.status(200).json({
            success: true,
            data: preference
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update preferences
const updatePreferences = async (req, res) => {
    try {
        const preference = await Preference.findOneAndUpdate(
            {},
            req.body,
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            data: preference
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getPreferences, updatePreferences };
