import React, { useState } from 'react';
import WeatherDisplay from './components/WeatherDisplay';

const App = () => {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);

    const fetchWeather = async () => {
        if (!city) return;

        const response = await fetch(`/api/weather?city=${city}`);
        const data = await response.json();
        setWeatherData(data);
    };

    const handleInputChange = (event) => {
        setCity(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        fetchWeather();
    };

    return (
        <div>
            <h1>Weather App</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    value={city} 
                    onChange={handleInputChange} 
                    placeholder="Enter city name" 
                />
                <button type="submit">Get Weather</button>
            </form>
            {weatherData && <WeatherDisplay data={weatherData} />}
        </div>
    );
};

export default App;