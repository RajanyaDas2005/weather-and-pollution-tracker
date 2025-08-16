const express = require('express');
const router = express.Router();
const weatherService = require('./services/weather.service');
const pollutionService = require('./services/pollution.service');

// Weather Endpoint
router.get('/weather', async (req, res) => {
  try {
    const { city } = req.query;
    if (!city) return res.status(400).json({ error: "City is required!" });
    const weatherData = await weatherService.getWeatherData(city);
    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Pollution Endpoint
router.get('/pollution', async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) return res.status(400).json({ error: "Latitude & Longitude required!" });
    const pollutionData = await pollutionService.getPollutionData(lat, lon);
    res.json(pollutionData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;