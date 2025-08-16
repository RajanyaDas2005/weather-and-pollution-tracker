const axios = require('axios');
require('dotenv').config();

const getPollutionData = async (lat, lon) => {
  const apiKey = process.env.POLLUTION_API_KEY;
  const url = `http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
  
  const response = await axios.get(url);
  return {
    aqi: response.data.list[0].main.aqi,
    components: response.data.list[0].components,
    timestamp: new Date(response.data.list[0].dt * 1000)
  };
};

module.exports = { getPollutionData };