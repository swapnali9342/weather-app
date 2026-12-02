
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
const cors = require("cors");
app.use(cors());

// API Routes
app.use("/api/locations", require("./routes/locationRoutes"));
app.use("/api/preferences", require("./routes/preferenceRoutes"));
app.use("/api/weather", require("./routes/weatherRoutes"));

app.get("/", (req, res) => {
    res.send("Weather App Backend is Running!");
});

// Start server after database connects
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
    }
};

startServer();
