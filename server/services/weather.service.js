const axios = require('axios');
require('dotenv').config();

const getWeatherData = async (city) => {
  const apiKey = process.env.WEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
  const response = await axios.get(url);
  return {
    city: response.data.name,
    temperature: response.data.main.temp,
    humidity: response.data.main.humidity,
    windSpeed: response.data.wind.speed,
    conditions: response.data.weather[0].description,
    icon: response.data.weather[0].icon,
    coord: response.data.coord // For pollution API
  };
};

module.exports = { getWeatherData };