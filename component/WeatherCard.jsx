// src/component/WeatherCard.jsx
import React from 'react';

const WeatherCard = ({ weatherData, unit, onToggleUnit }) => {
  if (!weatherData) return null;

  const { city, temperature, condition, icon, feelsLike, humidity, windSpeed } = weatherData;
  
  const convertTemp = (temp) => {
    if (unit === 'F') {
      // Convert Celsius to Fahrenheit
      return Math.round((temp * 9/5) + 32);
    }
    // Return Celsius (already in Celsius from API)
    return Math.round(temp);
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{city}</h2>
        <button onClick={onToggleUnit} className="unit-toggle">
          {unit === 'C' ? 'Switch to °F' : 'Switch to °C'}
        </button>
      </div>
      
      <div className="weather-main">
        <img 
          src={getWeatherIcon(icon)} 
          alt={condition}
          className="weather-icon"
        />
        <div className="temperature">
          {convertTemp(temperature)}°{unit}
        </div>
      </div>
      
      <div className="weather-details">
        <p className="condition">{condition}</p>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Feels like:</span>
            <span className="detail-value">{convertTemp(feelsLike)}°{unit}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Humidity:</span>
            <span className="detail-value">{humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Wind:</span>
            <span className="detail-value">{windSpeed} m/s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;