/*
const GEO_URL =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_URL =
    "https://api.open-meteo.com/v1/forecast";

export async function getWeatherByCity(city) {

    // Obtener coordenadas

    const geoResponse = await fetch(
        `${GEO_URL}?name=${encodeURIComponent(city)}&count=1`
    );

    const geoData = await geoResponse.json();

    if (!geoData.results) {
        throw new Error("Ciudad no encontrada");
    }

    const cityData = geoData.results[0];

    const {
        latitude,
        longitude,
        name,
        country
    } = cityData;

    // Obtener temperatura

    const weatherResponse = await fetch(
        `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius`
    );

    const weatherData = await weatherResponse.json();

    return {
        city: name,
        country,
        temperature: weatherData.current_weather.temperature
    };
}
*/


/**
 * API de geolocalización de Open-Meteo
 */
const GEOCODING_API_URL =
    "https://geocoding-api.open-meteo.com/v1/search";

/**
 * API meteorológica de Open-Meteo
 */
const WEATHER_API_URL =
    "https://api.open-meteo.com/v1/forecast";

/**
 * Busca una ciudad y devuelve
 * sus coordenadas.
 *
 * @param {string} city
 * @returns {Object}
 */
async function getCityCoordinates(city) {

    const response = await fetch(
        `${GEOCODING_API_URL}?name=${encodeURIComponent(city)}&count=1&language=es&format=json`
    );

    if (!response.ok) {
        throw new Error(
            "No fue posible conectar con el servicio de ciudades."
        );
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error(
            "La ciudad ingresada no existe."
        );
    }

    const cityData = data.results[0];

    return {
        city: cityData.name,
        country: cityData.country,
        latitude: cityData.latitude,
        longitude: cityData.longitude
    };
}

/**
 * Obtiene el clima actual
 * utilizando coordenadas.
 *
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Object}
 */
async function getCurrentWeather(
    latitude,
    longitude
) {

    const response = await fetch(
        `${WEATHER_API_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code`
    );

    if (!response.ok) {
        throw new Error(
            "No fue posible obtener los datos meteorológicos."
        );
    }

    const data = await response.json();

    return data.current;
}

/**
 * Obtiene el pronóstico meteorológico
 * para los próximos 5 días.
 *
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<Array>}
 */
export async function getFiveDayForecast(
    latitude,
    longitude
) {

    const response = await fetch(
        `${WEATHER_API_URL}?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`
    );

    if (!response.ok) {
        throw new Error(
            "No fue posible obtener el pronóstico."
        );
    }

    const data = await response.json();

    return data.daily.time.map(
        (date, index) => ({
            date,
            maxTemp:
                data.daily.temperature_2m_max[index],
            minTemp:
                data.daily.temperature_2m_min[index],
            weatherCode:
                data.daily.weather_code[index]
        })
    );
}



/**
 * Función principal que
 * combina geocodificación
 * + consulta meteorológica.
 *
 * @param {string} city
 * @returns {Object}
 
export async function getWeatherByCity(city) {

    try {

        const cityInfo =
            await getCityCoordinates(city);

        const weather =
            await getCurrentWeather(
                cityInfo.latitude,
                cityInfo.longitude
            );

        return {

            city:
                cityInfo.city,

            country:
                cityInfo.country,

            temperature:
                weather.temperature_2m,

            apparentTemperature:
                weather.apparent_temperature,

            humidity:
                weather.relative_humidity_2m,

            windSpeed:
                weather.wind_speed_10m,

            weatherCode:
                weather.weather_code,

            updatedAt:
                weather.time
        };

    } catch (error) {

        throw new Error(
            error.message ||
            "Error inesperado al consultar el clima."
        );

    }
}
*/


/**
 * Obtiene la información meteorológica actual de una ciudad utilizando
 * las APIs de Geocodificación y Clima de Open-Meteo.
 *
 * El proceso consta de dos pasos:
 * 1. Buscar las coordenadas geográficas de la ciudad.
 * 2. Consultar los datos meteorológicos actuales para esas coordenadas.
 *
 * @async
 * @function getWeatherByCity
 *
 * @param {string} city
 * Nombre de la ciudad que se desea consultar.
 * Ejemplo: "Barranquilla", "Bogotá", "Madrid".
 *
 * @returns {Promise<Object>} Promesa que resuelve con un objeto que contiene:
 * @returns {string} returns.city Nombre de la ciudad encontrada.
 * @returns {string} returns.country País al que pertenece la ciudad.
 * @returns {number} returns.temperature Temperatura actual en grados Celsius.
 * @returns {number} returns.apparentTemperature Sensación térmica en grados Celsius.
 * @returns {number} returns.humidity Humedad relativa en porcentaje.
 * @returns {number} returns.windSpeed Velocidad del viento en km/h.
 * @returns {number} returns.weatherCode Código meteorológico devuelto por Open-Meteo.
 * @returns {string} returns.updatedAt Fecha y hora de la última actualización.
 *
 * @throws {Error}
 * Se lanza cuando:
 * - La ciudad no existe.
 * - La API no responde correctamente.
 * - Ocurre un error inesperado durante la consulta.
 *
 * @example
 * const weather = await getWeatherByCity("Barranquilla");
 *
 * console.log(weather);
 *
 * // Resultado:
 * // {
 * //   city: "Barranquilla",
 * //   country: "Colombia",
 * //   temperature: 31.2,
 * //   apparentTemperature: 35.1,
 * //   humidity: 78,
 * //   windSpeed: 14.8,
 * //   weatherCode: 2,
 * //   updatedAt: "2026-06-01T15:00"
 * // }
 */




/**
 * Obtiene información meteorológica
 * a partir del nombre de una ciudad.
 *
 * @param {string} city
 * @returns {Promise<Object>}
 */
export async function getWeatherByCity(city) {

    if (!city || !city.trim()) {
        throw new Error(
            "Debes ingresar una ciudad válida."
        );
    }

    try {

        const cityInfo =
            await getCityCoordinates(city);

        const weather =
            await getCurrentWeather(
                cityInfo.latitude,
                cityInfo.longitude
            );

        if (!weather) {
            throw new Error(
                "No se recibieron datos meteorológicos."
            );
        }

        const {
            city: cityName,
            country
        } = cityInfo;

        const {
            temperature_2m,
            apparent_temperature,
            relative_humidity_2m,
            wind_speed_10m,
            weather_code,
            time
        } = weather;

        return {

            city:
                cityInfo.city,

            country:
                cityInfo.country,

            latitude:
                cityInfo.latitude,

            longitude:
                cityInfo.longitude,

            temperature:
                weather.temperature_2m,

            apparentTemperature:
                weather.apparent_temperature,

            humidity:
                weather.relative_humidity_2m,

            windSpeed:
                weather.wind_speed_10m,

            weatherCode:
                weather.weather_code,

            updatedAt:
                weather.time
        };

    } catch (error) {

        if (error instanceof Error) {
            throw error;
        }

        throw new Error(
            "Error inesperado al consultar el clima."
        );

    }
}