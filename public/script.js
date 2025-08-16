document.getElementById('searchBtn').addEventListener('click', fetchData);

// Also allow Enter key in input field
document.getElementById('cityInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') fetchData();
});

async function fetchData() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) {
    showAlert('Please enter a city name!');
    return;
  }

  showLoading(true);

  try {
    // Fetch Weather Data
    const weatherRes = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    const weatherData = await processResponse(weatherRes, 'weather');
    
    displayWeather(weatherData);

    // Fetch Pollution Data
    if (weatherData.coord) {
      const pollutionRes = await fetch(
        `/api/pollution?lat=${weatherData.coord.lat}&lon=${weatherData.coord.lon}`
      );
      const pollutionData = await processResponse(pollutionRes, 'pollution');
      displayPollution(pollutionData);
    }
  } catch (error) {
    console.error('Error:', error);
    showAlert(error.message);
  } finally {
    showLoading(false);
  }
}

async function processResponse(response, type) {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch ${type} data`);
  }
  
  return data;
}

function displayWeather(data) {
  const weatherInfo = document.getElementById('weatherInfo');
  
  // Set AQI color based on level
  const aqiColor = getAqiColor(data.aqi);
  
  weatherInfo.innerHTML = `
    <div class="weather-header">
      <h3>${data.city || 'N/A'}</h3>
      <img src="https://openweathermap.org/img/wn/${data.icon}@2x.png" alt="Weather icon" class="weather-icon">
    </div>
    <div class="weather-details">
      <p><i class="fas fa-temperature-high"></i> <strong>Temperature:</strong> ${data.temperature || 'N/A'}°C</p>
      <p><i class="fas fa-tint"></i> <strong>Humidity:</strong> ${data.humidity || 'N/A'}%</p>
      <p><i class="fas fa-wind"></i> <strong>Wind:</strong> ${data.windSpeed || 'N/A'} m/s</p>
      <p><i class="fas fa-cloud"></i> <strong>Conditions:</strong> ${data.conditions || 'N/A'}</p>
    </div>
  `;
}

function displayPollution(data) {
  const aqiLevels = ["Good", "Fair", "Moderate", "Poor", "Very Poor"];
  const aqiColor = getAqiColor(data.aqi);
  
  document.getElementById('pollutionInfo').innerHTML = `
    <div class="aqi-display">
      <h3>Air Quality Index</h3>
      <div class="aqi-value" style="color: ${aqiColor}">
        ${data.aqi} - ${aqiLevels[data.aqi - 1] || 'Unknown'}
      </div>
      <div class="aqi-visual">
        <div class="aqi-bar" style="width: ${data.aqi * 20}%; background: ${aqiColor}"></div>
      </div>
    </div>
    <div class="pollution-details">
      <p><i class="fas fa-smog"></i> <strong>PM2.5:</strong> ${data.components?.pm2_5 || 'N/A'} µg/m³</p>
      <p><i class="fas fa-smog"></i> <strong>PM10:</strong> ${data.components?.pm10 || 'N/A'} µg/m³</p>
      <p><i class="fas fa-fire"></i> <strong>CO:</strong> ${data.components?.co || 'N/A'} µg/m³</p>
      <p><i class="fas fa-clock"></i> <strong>Updated:</strong> ${new Date(data.timestamp).toLocaleString() || 'N/A'}</p>
    </div>
  `;
}

function getAqiColor(aqi) {
  const colors = [
    '#4ade80', // Good (1)
    '#a3e635', // Fair (2)
    '#facc15', // Moderate (3)
    '#f97316', // Poor (4)
    '#ef4444'  // Very Poor (5)
  ];
  return colors[aqi - 1] || '#6b7280';
}

function showLoading(show) {
  document.getElementById('loading').style.display = show ? 'block' : 'none';
}

function showAlert(message) {
  alert(message); // Replace with a prettier modal in production
}