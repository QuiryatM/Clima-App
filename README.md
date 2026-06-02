# 🌤️ Clima-App

Aplicación web desarrollada con HTML5, CSS3 y JavaScript Vanilla que permite consultar información meteorológica en tiempo real utilizando la API de Open-Meteo.

---

## 🚀 Características

* Búsqueda de ciudades por nombre.
* Consulta meteorológica en tiempo real.
* Visualización de:

  * Ciudad.
  * País.
  * Temperatura actual.
  * Sensación térmica.
  * Humedad.
  * Velocidad del viento.
  * Estado del clima.
  * Fecha y hora de actualización.
* Iconos e imágenes dinámicas según el clima.
* Gestión de errores.
* Indicador de carga.
* Diseño responsive.
* Arquitectura modular basada en ES Modules.

---

## 🛠 Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript ES6+
* Open-Meteo API

---

## 📁 Estructura del proyecto

clima-app/

├── index.html

├── css/

│   ├── styles.css

│   └── responsive.css

├── js/

│   ├── main.js

│   ├── api.js

│   ├── ui.js

│   └── utils.js

├── assets/

│   ├── images/

│   │   ├── sunny.png

│   │   ├── cloudy.png

│   │   └── rain.png

│   └── icons/

│       └── weather-icon.svg

├── data/

│   └── cities.json

└── README.md

---

## 🧩 Arquitectura

### main.js

Controla:

* Eventos.
* Inicialización.
* Coordinación entre módulos.

### api.js

Gestiona:

* Geocodificación.
* Consulta meteorológica.
* Manejo de errores.

### ui.js

Gestiona:

* Renderizado de información.
* Estados de carga.
* Mensajes de error.

### utils.js

Contiene:

* Utilidades reutilizables.
* Formateo de fechas.
* Traducción de códigos meteorológicos.
* Selección de imágenes.

---

## ⚙️ Instalación

1. Clonar o descargar el proyecto.

2. Abrir la carpeta en Visual Studio Code.

3. Instalar la extensión:

* Live Server

4. Ejecutar:

Click derecho sobre:

index.html

Seleccionar:

Open with Live Server

---

## 🌐 API utilizada

### Geocodificación

https://geocoding-api.open-meteo.com/v1/search

### Clima actual

https://api.open-meteo.com/v1/forecast

Documentación oficial:

https://open-meteo.com/

---

## 📱 Responsive Design

La aplicación está optimizada para:

* Desktop.
* Tablet.
* Smartphone.

---

## 🔮 Mejoras futuras

### Pronóstico extendido

* Próximos 7 días.
* Próximas 24 horas.

### Geolocalización

* Detectar ubicación actual del usuario.

### Historial

* Guardar búsquedas recientes en localStorage.

### Favoritos

* Ciudades favoritas.

### Modo oscuro / claro

* Cambio dinámico de tema.

### Autocompletado

* Sugerencias usando cities.json.

### Animaciones

* Transiciones climáticas.
* Fondos dinámicos según el clima.

---

## 👨‍💻 Autor

Proyecto desarrollado con arquitectura modular y buenas prácticas de Frontend moderno.
