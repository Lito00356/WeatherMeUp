class WeatherController {
    async getWeather(req, res) {
        const city = req.params.city;
        const apiKey = 'YOUR_API_KEY'; // Replace with your actual API key
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error('City not found');
            }
            const data = await response.json();
            res.json({
                temperature: data.main.temp,
                weather: data.weather[0].description,
                city: data.name
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = WeatherController;