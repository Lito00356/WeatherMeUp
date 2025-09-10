import React from 'react';

const WeatherDisplay = ({ weatherData }) => {
    if (!weatherData) {
        return <div>Loading...</div>;
    }

    const { temperature, condition } = weatherData;

    return (
        <div>
            <h2>Weather Information</h2>
            <p>Temperature: {temperature}°C</p>
            <p>Condition: {condition}</p>
        </div>
    );
};

export default WeatherDisplay;