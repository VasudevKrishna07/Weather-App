// script.js
const API_KEY = '56887da5c0c6245f313f8d1d937eb71b';
const searchBtn = document.getElementById('searchBtn');
const geoBtn = document.getElementById('geoBtn');
const cityInput = document.getElementById('cityInput');
const recentSelect = document.getElementById('recentSelect');
const currentSection = document.getElementById('currentWeather');
const forecastSection = document.getElementById('forecast');
const currentDetails = document.getElementById('currentDetails');
const forecastDetails = document.getElementById('forecastDetails');
const inputError = document.getElementById('inputError');

let recentCities = JSON.parse(localStorage.getItem('recentCities')) || [];

// Regex: only letters, spaces, hyphens, min 2 chars
function isValidCityName(name) {
  return /^[a-zA-Z\s\-]{2,}$/.test(name.trim());
}

function showInputError(msg) {
  inputError.textContent = msg;
  inputError.classList.remove('hidden');
}
function hideInputError() {
  inputError.textContent = '';
  inputError.classList.add('hidden');
}

function updateRecentDropdown() {
  if (recentCities.length) {
    recentSelect.innerHTML = '<option value="">Select recent city</option>' +
      recentCities.map(city => `<option value="${city}">${city}</option>`).join('');
    recentSelect.classList.remove('hidden');
  } else {
    recentSelect.classList.add('hidden');
  }
}

function saveRecent(city) {
  if (!recentCities.includes(city)) {
    recentCities.unshift(city);
    if (recentCities.length > 5) recentCities.pop();
    localStorage.setItem('recentCities', JSON.stringify(recentCities));
    updateRecentDropdown();
  }
}

async function fetchCurrent(city) {
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);
  if (!res.ok) throw new Error('City not found');
  return res.json();
}

async function fetchForecast(city) {
  const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`);
  if (!res.ok) throw new Error('Forecast not available');
  return res.json();
}

// 1. Weather condition to background mapping
const weatherBackgrounds = {
  Clear: {
    img: "url('https://images.pexels.com/photos/531756/pexels-photo-531756.jpeg')",
    color: "text-yellow-50",
    opacity: "opacity-30"
  },
  Clouds: {
    img: "url('https://images.pexels.com/photos/209831/pexels-photo-209831.jpeg')",
    color: "text-yellow-50",
    opacity: "opacity-30"
  },
  Rain: {
    img: "url('https://images.pexels.com/photos/459451/pexels-photo-459451.jpeg')",
    color: "text-[#fefce8]",
    opacity: "opacity-30"
  },
  Thunderstorm: {
    img: "url('https://images.pexels.com/photos/18015078/pexels-photo-18015078.jpeg')",
    color: "text-white",
    opacity: "opacity-30"
  },
  Snow: {
    img: "url('https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&w=800&q=80')",
    color: "text-blue",
    opacity: "opacity-30"
  },
  Drizzle: {
    img: "url('https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=800&q=80')",
    color: "text-yellow",
    opacity: "opacity-30"
  },
  Mist: {
    img: "url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80')",
    color: "text-yellow",
    opacity: "opacity-30"
  },
  Smoke: {
    img: "url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80')",
    color: "text-yellow",
    opacity: "opacity-30"
  },
  Haze: {
    img: "url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80')",
    color: "text-yellow",
    opacity: "opacity-30"
  },
  Fog: {
    img: "url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80')",
    color: "text-yellow",
    opacity: "opacity-30"
  },
  Sand: {
    img: "url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80')",
    color: "text-yellow",
    opacity: "opacity-30"
  },
  Dust: {
    img: "url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80')",
    color: "text-yellow-900",
    opacity: "opacity-30"
  },
  Ash: {
    img: "url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80')",
    color: "text-yellow-900",
    opacity: "opacity-30"
  },
  Squall: {
    img: "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80')",
    color: "text-white",
    opacity: "opacity-30"
  },
  Tornado: {
    img: "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80')",
    color: "text-white",
    opacity: "opacity-30"
  }
};

function getWeatherStyle(main) {
  return weatherBackgrounds[main] || weatherBackgrounds['Clear'];
}

async function getImageBrightness(imageUrl) {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "Anonymous";
    img.src = imageUrl.replace(/^url\(['"]?/, '').replace(/['"]?\)$/, '');
    img.onload = function () {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, img.width, img.height);
      const imageData = ctx.getImageData(0, 0, img.width, img.height);
      let total = 0;
      for (let i = 0; i < imageData.data.length; i += 4) {
        // Simple luminance formula
        const r = imageData.data[i];
        const g = imageData.data[i + 1];
        const b = imageData.data[i + 2];
        total += 0.299 * r + 0.587 * g + 0.114 * b;
      }
      const avg = total / (img.width * img.height);
      resolve(avg);
    };
    img.onerror = function () {
      resolve(255); // fallback to light
    };
  });
}

async function renderCurrent(data) {
  const city = data.name;
  const country = data.sys.country;
  const main = data.weather[0].main;

  const currentWeatherSection = document.getElementById('currentWeather');
  // Get city image from Pixabay
  const cityImgUrl = await getCityImage(city);
  const imgUrl = cityImgUrl.replace(/^url\(['"]?/, '').replace(/['"]?\)$/, '');
  currentWeatherSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.45)), url('${imgUrl}')`;
  currentWeatherSection.style.backgroundSize = "cover";
  currentWeatherSection.style.backgroundPosition = "center";
  currentWeatherSection.style.backgroundRepeat = "no-repeat";

  // Dynamically set font color based on image brightness
  let fontColorClass = "text-white";
  try {
    const brightness = await getImageBrightness(cityImgUrl);
    fontColorClass = brightness > 90 ? "text-white" : "text-gray-900";
  } catch {
    fontColorClass = "text-white";
  }

  currentWeatherSection.className = `p-6 rounded-lg shadow-md mb-6 lg:mb-0 font-sans ${fontColorClass}`;
  currentDetails.innerHTML = `
    <div>
      <p class="font-bold">City:</p>
      <p>${city}, ${country}</p>
    </div>
    <div>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather icon" />
      <p class="capitalize">${data.weather[0].description}</p>
    </div>
    <div><p class="font-bold">Temperature:</p> <p>${data.main.temp} °C</p></div>
    <div><p class="font-bold">Humidity:</p> <p>${data.main.humidity}%</p></div>
    <div><p class="font-bold">Wind Speed:</p> <p>${data.wind.speed} m/s</p></div>
  `;
  currentSection.classList.remove('hidden');
}

function renderForecast(data) {
  const daily = data.list.filter(item => item.dt_txt.includes('12:00:00')).slice(0,5);
  forecastDetails.innerHTML = daily.map((item, idx) => {
    const main = item.weather[0].main;
    const style = getWeatherStyle(main);
    const imgUrl = style.img.replace(/^url\(['"]?/, '').replace(/['"]?\)$/, '');
    return `
      <div class="weather-card font-sans ${style.color}" 
        style="background-image:linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.45)), url('${imgUrl}');background-size:cover;background-position:center;background-repeat:no-repeat;">
        <p class="font-semibold">${new Date(item.dt_txt).toLocaleDateString()}</p>
        <img class="mx-auto" src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png" alt="Icon" />
        <p>${item.main.temp} °C</p>
        <p>💧 ${item.main.humidity}%</p>
        <p>🌬️ ${item.wind.speed} m/s</p>
      </div>
    `;
  }).join('');
  forecastSection.classList.remove('hidden');
}

async function handleSearch(city) {
  hideInputError();
  if (!isValidCityName(city)) {
    showInputError('Please enter a valid city name (letters, spaces, hyphens only).');
    return;
  }
  try {
    const current = await fetchCurrent(city);
    const forecast = await fetchForecast(city);
    await renderCurrent(current); // <-- await here
    renderForecast(forecast);
    saveRecent(city);
  } catch (err) {
    showInputError(err.message);
  }
}

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  handleSearch(city);
});

cityInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    handleSearch(cityInput.value.trim());
  }
});

recentSelect.addEventListener('change', () => {
  const city = recentSelect.value;
  if (city) handleSearch(city);
});

geoBtn.addEventListener('click', () => {
  getWeatherByGeolocation();
});

function getWeatherByGeolocation() {
  hideInputError();
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`);
          if (!res.ok) throw new Error('Location not found');
          const data = await res.json();
          cityInput.value = data.name;
          handleSearch(data.name);
        } catch (err) {
          showInputError(err.message);
        }
      },
      // If denied or ignored, fallback to IP-based location
      () => {
        showInputError('Geolocation permission denied. Showing weather for your approximate location.');
        getCityByIP();
      }
    );
  } else {
    showInputError('Geolocation not supported.');
    getCityByIP();
  }
}

async function getCityByIP() {
  try {
    const res = await fetch('https://ipapi.co/json');
    if (!res.ok) throw new Error('IP location not available');
    const data = await res.json();
    console.log('IP location data:', data); // Debug output
    if (data && data.city) {
      // Do NOT set cityInput.value here
      handleSearch(data.city);
    } else {
      handleSearch('London');
    }
  } catch {
    handleSearch('London');
  }
}

// On load: try geolocation, else show default city
window.addEventListener('DOMContentLoaded', () => {
  updateRecentDropdown();
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`);
          if (!res.ok) throw new Error('Location not found');
          const data = await res.json();
          // Do NOT set cityInput.value here
          handleSearch(data.name);
        } catch {
          getCityByIP();
        }
      },
      () => getCityByIP()
    );
  } else {
    getCityByIP();
  }
});

async function getCityImage(city) {
  const apiKey = '51564638-5f1f77f382b9b3196a2ff55eb'; // <-- Replace with your key
  const url = `https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(city + ' city skyline')}&image_type=photo&orientation=horizontal&per_page=3&safesearch=true`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.hits && data.hits.length > 0) {
      return `url('${data.hits[0].webformatURL}')`;
    }
  } catch (e) {
    // fallback below
  }
  // fallback image if no result
  return "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80')";
}
