const express = require('express');
const WeatherController = require('../controllers/weatherController');

const router = express.Router();
const weatherController = new WeatherController();

const setRoutes = (app) => {
    router.get('/weather/:city', weatherController.getWeather);
    app.use('/api', router);
};

module.exports = setRoutes;