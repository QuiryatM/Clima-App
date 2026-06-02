/*
export function capitalize(text) {
    return text.charAt(0).toUpperCase() +
           text.slice(1).toLowerCase();
}
*/

/**
 * Traduce los weather codes de Open-Meteo
 * a descripciones legibles para el usuario.
 */
export function getWeatherDescription(weatherCode) {

    const weatherDescriptions = {

        0: "Despejado",

        1: "Principalmente despejado",
        2: "Parcialmente nublado",
        3: "Nublado",

        45: "Niebla",
        48: "Niebla con escarcha",

        51: "Llovizna ligera",
        53: "Llovizna moderada",
        55: "Llovizna intensa",

        61: "Lluvia ligera",
        63: "Lluvia moderada",
        65: "Lluvia intensa",

        71: "Nevada ligera",
        73: "Nevada moderada",
        75: "Nevada intensa",

        80: "Chubascos ligeros",
        81: "Chubascos moderados",
        82: "Chubascos fuertes",

        95: "Tormenta eléctrica",
        96: "Tormenta con granizo",
        99: "Tormenta severa"
    };

    return (
        weatherDescriptions[weatherCode] ||
        "Condición desconocida"
    );
}

/**
 * Devuelve la ruta de la imagen
 * según la condición climática.
 */
export function getWeatherImage(weatherCode) {

    // Soleado
    if (weatherCode === 0) {
        return "./assets/images/sunny.png";
    }

    // Nublado
    if ([1, 2, 3, 45, 48].includes(weatherCode)) {
        return "./assets/images/cloudy.png";
    }

    // Lluvia
    if (
        [
            51, 53, 55,
            61, 63, 65,
            80, 81, 82,
            95, 96, 99
        ].includes(weatherCode)
    ) {
        return "./assets/images/rain.png";
    }

    // Imagen por defecto
    return "./assets/images/cloudy.png";
}

/**
 * Formatea la fecha y hora
 * para mostrarla al usuario.
 */
export function formatDateTime(dateString) {

    const date = new Date(dateString);

    return date.toLocaleString("es-CO", {
        dateStyle: "full",
        timeStyle: "short"
    });
}

/**
 * Elimina espacios innecesarios.
 */
export function sanitizeInput(text) {

    return text.trim();
}