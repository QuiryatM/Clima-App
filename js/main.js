/*
import { getWeatherByCity }
from "./api.js";

import {
    displayWeather,
    showError
}
from "./ui.js";

const button =
    document.getElementById(
        "searchBtn"
    );

button.addEventListener(
    "click",
    async () => {

        const city =
            document
                .getElementById(
                    "cityInput"
                )
                .value
                .trim();

        if (!city) {
            showError(
                "Debes ingresar una ciudad"
            );
            return;
        }

        try {

            const weatherData =
                await getWeatherByCity(city);

            displayWeather(
                weatherData
            );

        } catch (error) {

            showError(
                error.message
            );

        }
    }
);
*/


import {
    getWeatherByCity,
    getFiveDayForecast
} from "./api.js";

import {
    renderWeatherCard,
    renderForecast,
    showLoading,
    hideLoading,
    showError,
    hideError,
    clearWeather
} from "./ui.js";

import {
    sanitizeInput
} from "./utils.js";

/**
 * Referencias al DOM
 */
const cityInput =
    document.getElementById(
        "cityInput"
    );

const searchButton =
    document.getElementById(
        "searchButton"
    );

/**
 * Ejecuta una búsqueda
 * de clima por ciudad.
 */
async function searchWeather() {

    const city =
        sanitizeInput(
            cityInput.value
        );

    // Validación básica
    if (!city) {

        showError(
            "Por favor ingresa una ciudad."
        );

        clearWeather();

        return;
    }

    try {

        hideError();

        clearWeather();

        showLoading();

        const weatherData =
    await getWeatherByCity(city);

renderWeatherCard(weatherData);

        const forecastData =
    await getFiveDayForecast(
        weatherData.latitude,
        weatherData.longitude
    );

renderForecast(forecastData);

    } catch (error) {

        clearWeather();

        showError(
            error.message
        );

    } finally {

        hideLoading();

    }
}

/**
 * Evento click
 */
searchButton.addEventListener(
    "click",
    () => {
        console.log("Botón funcionando");
        searchWeather();
    }
);

/**
 * Permite buscar
 * presionando Enter.
 */
cityInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {
            searchWeather();
        }

    }
);

/**
 * Inicialización
 */
function init() {

    cityInput.focus();

}

/**
 * Arranque de la aplicación
 */
init();
