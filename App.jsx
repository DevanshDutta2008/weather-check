// src/App.jsx
import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './component/SearchBar';
import WeatherCard from './component/WeatherCard';
import LoadingSpinner from './component/LoadingSpinner';
import RecentSearches from './component/RecentSearches';
import useLocalStorage from './hooks/useLocalStorage';
import './App.css';

// API configuration
const API_KEY = '77bc19dad4159c27b467f1dfcc78516d';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('C');
  const [recentSearches, setRecentSearches] = useLocalStorage('recentSearches', []);

  const fetchWeather = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('City not found. Please check the name and try again.');
        }
        throw new Error('Failed to fetch weather data. Please try again.');
      }
      
      const data = await response.json();
      
      const weatherInfo = {
        city: data.name,
        temperature: data.main.temp,
        condition: data.weather[0].description,
        icon: data.weather[0].icon,
        feelsLike: data.main.feels_like,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed
      };
      
      setWeatherData(weatherInfo);
      
      setRecentSearches(prev => {
        const updated = [city, ...prev.filter(c => c.toLowerCase() !== city.toLowerCase())];
        return updated.slice(0, 5);
      });
      
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, [setRecentSearches]);

  const handleToggleUnit = () => {
    setUnit(prev => prev === 'C' ? 'F' : 'C'); // This toggles correctly now
  };

  const handleSelectRecentCity = (city) => {
    fetchWeather(city);
  };

  useEffect(() => {
    fetchWeather('London');
  }, [fetchWeather]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>☁️ Weather Checker</h1>
        <p>Check weather conditions for any city worldwide</p>
      </header>
      
      <main className="app-main">
        <SearchBar onSearch={fetchWeather} loading={loading} />
        
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}
        
        {loading && <LoadingSpinner />}
        
        {weatherData && !loading && !error && (
          <WeatherCard 
            weatherData={weatherData}
            unit={unit}
            onToggleUnit={handleToggleUnit}
          />
        )}
        
        {recentSearches.length > 0 && (
          <RecentSearches 
            searches={recentSearches}
            onSelectCity={handleSelectRecentCity}
          />
        )}
      </main>
    </div>
  );
}

export default App;