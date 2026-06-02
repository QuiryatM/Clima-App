/*
export function displayWeather(data) {

    const container =
        document.getElementById(
            "weatherContainer"
        );

    container.innerHTML = `
        <div class="weather-card">

            <h2>
                ${data.city},
                ${data.country}
            </h2>

            <p class="temperature">
                🌡️ ${data.temperature} °C
            </p>

        </div>
    `;
}

export function showError(message) {

    const container =
        document.getElementById(
            "weatherContainer"
        );

    container.innerHTML = `
        <p>${message}</p>
    `;
}
*/


import {
    getWeatherDescription,
    getWeatherImage,
    formatDateTime
} from "./utils.js";

/**
 * Referencias al DOM
 */
const weatherContainer =
    document.getElementById(
        "weatherContainer"
    );

const loadingContainer =
    document.getElementById(
        "loading"
    );

const errorContainer =
    document.getElementById(
        "errorContainer"
    );

const errorMessage =
    document.getElementById(
        "errorMessage"
    );

/**
 * Limpia el contenedor principal.
 */
export function clearWeather() {

    weatherContainer.innerHTML = "";

}

/**
 * Muestra el indicador de carga.
 */
export function showLoading() {

    loadingContainer.classList.remove(
        "hidden"
    );

}

/**
 * Oculta el indicador de carga.
 */
export function hideLoading() {

    loadingContainer.classList.add(
        "hidden"
    );

}

/**
 * Muestra mensaje de error.
 *
 * @param {string} message
 */
export function showError(message) {

    errorMessage.textContent =
        message;

    errorContainer.classList.remove(
        "hidden"
    );

}

/**
 * Oculta el mensaje de error.
 */
export function hideError() {

    errorContainer.classList.add(
        "hidden"
    );

    errorMessage.textContent = "";

}

/**
 * Genera la tarjeta meteorológica.
 *
 * @param {Object} weatherData
 */
export function renderWeatherCard(
    weatherData
) {

    const weatherDescription =
        getWeatherDescription(
            weatherData.weatherCode
        );

    const weatherImage =
        getWeatherImage(
            weatherData.weatherCode
        );

    const formattedDate =
        formatDateTime(
            weatherData.updatedAt
        );

    weatherContainer.innerHTML = `
    
        <article class="weather-card">

            <div class="weather-header">

                <div>

                    <h2 class="city-name">
                        ${weatherData.city}
                    </h2>

                    <p>
                        ${weatherData.country}
                    </p>

                </div>

                <img
                    src="${weatherImage}"
                    alt="${weatherDescription}"
                    class="weather-icon"
                >

            </div>

            <section
                class="temperature-section"
            >

                <h3 class="temperature">
                    ${Math.round(
                        weatherData.temperature
                    )}°C
                </h3>

                <p
                    class="weather-description"
                >
                    ${weatherDescription}
                </p>

            </section>

            <section
                class="weather-details"
            >

                <div class="detail-card">

                    <p class="detail-title">
                        Sensación térmica
                    </p>

                    <p class="detail-value">
                        ${Math.round(
                            weatherData.apparentTemperature
                        )}°C
                    </p>

                </div>

                <div class="detail-card">

                    <p class="detail-title">
                        Humedad
                    </p>

                    <p class="detail-value">
                        ${weatherData.humidity}%
                    </p>

                </div>

                <div class="detail-card">

                    <p class="detail-title">
                        Viento
                    </p>

                    <p class="detail-value">
                        ${weatherData.windSpeed}
                        km/h
                    </p>

                </div>

            </section>

            <footer
                class="last-update"
            >

                Actualizado:
                ${formattedDate}

            </footer>

        </article>

    `;
}

export function renderForecast(
    forecastData
) {

    const weatherContainer =
        document.getElementById(
            "weatherContainer"
        );

    const forecastHTML =
        forecastData.map(day => `
            <div class="detail-card">

                <h4>
                    ${new Date(day.date)
                        .toLocaleDateString(
                            "es-CO",
                            {
                                weekday: "short"
                            }
                        )}
                </h4>

                <p>
                    Máx: ${Math.round(day.maxTemp)}°C
                </p>

                <p>
                    Mín: ${Math.round(day.minTemp)}°C
                </p>

            </div>
        `).join("");

    weatherContainer.innerHTML += `
        <article class="weather-card">

            <h3>
                Pronóstico 5 días
            </h3>

            <div class="forecast-grid">
                ${forecastHTML}
            </div>

        </article>
    `;
}