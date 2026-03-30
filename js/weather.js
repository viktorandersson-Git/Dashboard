function getWeatherText(code) {
    if (code === 0) return "Klart";
    if (code >= 1 && code <= 3) return "Molnigt";
    if (code >= 45 && code <= 48) return "Dimma";
    if (code >= 51 && code <= 67) return "Regn";
    if (code >= 71 && code <= 77) return "Snö";
    if (code >= 80 && code <= 82) return "Skurar";
    if (code >= 95) return "Åska";
    return "Okänt";
}

function getWeatherIcon(code) {
    if (code === 0) return "☀️";
    if (code >= 1 && code <= 3) return "☁️";
    if (code >= 45 && code <= 48) return "🌫️";
    if (code >= 51 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌦️";
    if (code >= 95) return "⛈️";
    return "🌍";
}

function getDayName(dateString, index) {
    if (index === 0) return "Idag";
    if (index === 1) return "Imorgon";

    const date = new Date(dateString);
    const days = [
        "Söndag",
        "Måndag",
        "Tisdag",
        "Onsdag",
        "Torsdag",
        "Fredag",
        "Lördag",
    ];
    return days[date.getDay()];
}

function getLocation() {
    return new Promise((resolve, reject) => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude,
                    });
                },
                (error) => {
                    reject(error);
                },
            );
        } else {
            reject(new Error("Din webbläsare stödjer inte platsdelning."));
        }
    });
}
async function getWeather() {
    try {
        const location = await getLocation();

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max&timezone=auto&forecast_days=3`;

        const response = await fetch(url);
        const data = await response.json();

        const weatherBox = document.getElementById("weather-box");
        weatherBox.textContent = "";

        const dates = data.daily.time;
        const maxTemps = data.daily.temperature_2m_max;
        const dailyCodes = data.daily.weather_code;

        for (let i = 0; i < 3; i++) {
            const dayCard = document.createElement("div");
            dayCard.classList.add("weather-card");

            const iconEl = document.createElement("div");
            iconEl.classList.add("weather-icon");

            const infoDiv = document.createElement("div");
            infoDiv.classList.add("weather-info");

            const dayNameEl = document.createElement("h3");
            dayNameEl.textContent = getDayName(dates[i], i);

            const tagsDiv = document.createElement("div");
            tagsDiv.classList.add("weather-tags");

            const tempEl = document.createElement("span");
            tempEl.classList.add("weather-temp");

            const textEl = document.createElement("span");
            textEl.classList.add("weather-text");

            if (i === 0) {
                iconEl.textContent = getWeatherIcon(data.current.weather_code);
                tempEl.textContent = `${Math.round(data.current.temperature_2m)}°C`;
                textEl.textContent = getWeatherText(data.current.weather_code);
            } else {
                // KORT 2 & 3 (FRAMTIDEN): Visa max-vädret för den dagen
                iconEl.textContent = getWeatherIcon(dailyCodes[i]);
                tempEl.textContent = `${Math.round(maxTemps[i])}°C`;
                textEl.textContent = getWeatherText(dailyCodes[i]);
            }

            tagsDiv.append(tempEl, textEl);
            infoDiv.append(dayNameEl, tagsDiv);
            dayCard.append(iconEl, infoDiv);

            // Lägg kortet på skärmen
            weatherBox.append(dayCard);
        }
    } catch (error) {
        console.error("Fel vid väderhämtning:", error);
        const weatherBox = document.getElementById("weather-box");
        weatherBox.textContent =
            "Du måste tillåta platsåtkomst för att se vädret.";
    }
}

getWeather();
