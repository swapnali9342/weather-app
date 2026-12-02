
/* ===== pages/settings.js ===== */
(function (App) {

    App.pages.settings = async function () {

        const root = App.$("#app");

        // Get existing local settings first
        let s = App.settings.get();

        // Load latest settings from MongoDB
        try {
            const preferences = await App.api.getPreferences();

            s.temp = preferences.temp;
            s.wind = preferences.wind;

            // Synchronize local settings
            App.settings.set("temp", s.temp);
            App.settings.set("wind", s.wind);

        } catch (error) {
            console.error("Could not load preferences:", error);
        }

        // Render settings UI
        root.innerHTML = `
            <header class="page-header">
                <h1>Settings</h1>
            </header>

            <section class="card">

                <div class="settings-row">
                    <div>
                        <div class="title">Temperature</div>
                        <div class="desc">Shown across the app</div>
                    </div>

                    ${App.ui.segmented(
                        'temp',
                        [
                            { value: 'C', label: '°C' },
                            { value: 'F', label: '°F' }
                        ],
                        s.temp
                    )}
                </div>

                <div class="settings-row">
                    <div>
                        <div class="title">Wind speed</div>
                        <div class="desc">Kilometres or miles per hour</div>
                    </div>

                    ${App.ui.segmented(
                        'wind',
                        [
                            { value: 'kmh', label: 'km/h' },
                            { value: 'mph', label: 'mph' }
                        ],
                        s.wind
                    )}
                </div>

                <p class="credit">
                    Weather data by Open-Meteo · Radar by Windy
                </p>

            </section>
        `;

        // Handle setting changes
        App.ui.bindSegmented(root, async (key, value) => {

            // Save locally
            App.settings.set(key, value);

            // Save in MongoDB
            try {
                await App.api.updatePreferences(key, value);
                console.log("Preference saved in MongoDB!");

            } catch (error) {
                console.error("Preference update failed:", error);
                alert("Could not save preference to database.");
            }

        });
    };

})(window.App = window.App || {});
