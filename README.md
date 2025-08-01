# host url
https://github.com/VasudevKrishna07/Weather-App.git

# Weather Forecast App
https://weather-app-five-ebon-55.vercel.app/

# Weather Forecast Application

![Weather Forecast Logo](./preview.png)

## Overview

The **Weather Forecast Application** is a modern, responsive web app that allows users to get accurate and up-to-date weather information for any city worldwide. Powered by the OpenWeatherMap API and enhanced with dynamic backgrounds from Pixabay, the app features a clean UI, real-time location support, and a user-friendly experience optimized for mobile and desktop browsers.

---

## Features

- **Current Weather:** See temperature, humidity, wind speed, and weather conditions for any city.
- **5-Day Forecast:** Get a five-day forecast with daily temperature and weather icons.
- **Search by City:** Enter city names with real-time input validation.
- **Use My Location:** Instantly get weather for your current location using device geolocation or fallback to IP.
- **Recent Cities:** Quick access to your last five searched cities, stored in local browser storage.
- **Dynamic Backgrounds:** Automatic background images that match each weather condition and city.
- **Responsive Design:** Works beautifully across devices—from smartphones to desktops.
- **Accessibility:** Keyboard navigation, ARIA labels, and high-contrast colors.

---

## Tech Stack

- **HTML5**, **CSS3** (Tailwind recommended), **Vanilla JavaScript (ES6+)**
- **APIs:** [OpenWeatherMap](https://openweathermap.org/), [Pixabay](https://pixabay.com/api/docs/)
- **No backend!** All logic is handled on the client-side (runs in your browser)

---

## Getting Started

### 1. Clone or Download

```

git clone https://github.com/your-username/weather-forecast-app.git

```
Or download the repository as ZIP and extract it.

### 2. Obtain API Keys

- **OpenWeatherMap API Key:** Create a free account at [OpenWeatherMap](https://openweathermap.org/api) to get your API key.
- **Pixabay API Key:** Register at [Pixabay](https://pixabay.com/api/docs/) for a free image search API key.

### 3. Configure API Keys

Edit your JavaScript file (usually `src/main.js` or `script.js`):

```

const API_KEY = 'YOUR_OPENWEATHERMAP_KEY';
// For city images:
const PIXABAY_API_KEY = 'YOUR_PIXABAY_KEY';

```

### 4. Run Locally

Open `index.html` in any modern browser.  
Access from a local server for best results (`python -m http.server` or VSCode Live Server).

---

## Project Structure

| File/Folder           | Description                                             |
|-----------------------|--------------------------------------------------------|
| `index.html`          | Main web page with the application UI                  |
| `src/main.js`         | JavaScript logic for weather, API, and UI              |
| `src/css/style.css`   | Custom CSS styles (add or replace as needed)           |
| `assets/logo.svg`     | Project logo shown in the app and README               |
| `README.md`           | This readme file                                       |

---

## Usage

1. Enter a city name and click "Search" to see the current weather and forecast.
2. Click "Use My Location" to get weather for your current position.
3. Select from the dropdown of recent cities for quick look-up.
4. The background will update to match the weather or city (if available).
5. If errors occur (e.g., city not found, location denied), clear messages will guide you.

---

## Screenshots

> _Add screenshots of your application interface here for both desktop and mobile views._

---

## Accessibility & Best Practices

- High-contrast color palette for readability.
- Keyboard and screen reader support built-in.
- Optimized for performance and fast load times.
- Respectful of user privacy: no data tracking.

---

## License

This project is licensed under the MIT License.

---

## Credits

- Weather data from [OpenWeatherMap](https://openweathermap.org/).
- City and background images from [Pixabay](https://pixabay.com/).

---

## Support

For bugs or suggestions, open an issue on the repository or email `your.email@example.com`.

---

**Enjoy real-time weather forecasting, anywhere!**


