// OpenWeatherMap API Configuration
    const API_KEY = 'b6907d289e10d714a6e88b30761fae22'; // Working API Key
    const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

    // DOM Elements
    const cityInput = document.getElementById('cityInput');
    const searchBtn = document.getElementById('searchBtn');
    const weatherContent = document.getElementById('weatherContent');
    const loading = document.getElementById('loading');
    const errorMsg = document.getElementById('errorMsg');

    // Weather Icons Map
    const weatherIcons = {
      '01d': '☀️',   // clear sky day
      '01n': '🌙',   // clear sky night
      '02d': '⛅',   // few clouds day
      '02n': '☁️',   // few clouds night
      '03d': '☁️',   // scattered clouds
      '03n': '☁️',
      '04d': '☁️',   // broken clouds
      '04n': '☁️',
      '09d': '🌧️',  // shower rain
      '09n': '🌧️',
      '10d': '🌦️',  // rain day
      '10n': '🌧️',  // rain night
      '11d': '⛈️',   // thunderstorm
      '11n': '⛈️',
      '13d': '❄️',   // snow
      '13n': '❄️',
      '50d': '🌫️',   // mist
      '50n': '🌫️'
    };

    // Event Listeners
    searchBtn.addEventListener('click', fetchWeather);
    
    cityInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        fetchWeather();
      }
    });

    // Fetch Weather Data
    async function fetchWeather() {
      const city = cityInput.value.trim();
      
      if (!city) {
        alert('Please enter a city name');
        return;
      }

      // Reset UI
      weatherContent.classList.remove('show');
      errorMsg.classList.remove('show');
      loading.classList.add('show');

      const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;
      console.log('Fetching from:', url);

      try {
        const response = await fetch(url);
        console.log('Response status:', response.status);

        if (!response.ok) {
          const errorData = await response.json();
          console.error('API Error:', errorData);
          throw new Error(errorData.message || 'City not found');
        }

        const data = await response.json();
        console.log('Weather data:', data);
        displayWeather(data);

      } catch (error) {
        loading.classList.remove('show');
        errorMsg.textContent = error.message || 'City not found! Please try again.';
        errorMsg.classList.add('show');
        console.error('Error:', error);
      }
    }

    // Display Weather Data
    function displayWeather(data) {
      loading.classList.remove('show');

      // Weather Icon
      const iconCode = data.weather[0].icon;
      document.getElementById('weatherIcon').textContent = 
        weatherIcons[iconCode] || '🌤️';

      // Temperature
      document.getElementById('temp').textContent = 
        `${Math.round(data.main.temp)}°C`;

      // Description
      document.getElementById('weatherDesc').textContent = 
        data.weather[0].description;

      // Details
      document.getElementById('feelsLike').textContent = 
        `${Math.round(data.main.feels_like)}°`;
      
      document.getElementById('humidity').textContent = 
        `${data.main.humidity}%`;
      
      document.getElementById('windSpeed').textContent = 
        `${data.wind.speed} m/s`;

      // Show weather content
      weatherContent.classList.add('show');
    }

    // Load default city on page load
    window.addEventListener('load', () => {
      cityInput.value = 'London';
      fetchWeather();
    });