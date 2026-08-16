import React, { useState } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(`http://localhost:5000/api/weather?city=${city}`);
      const data = await response.json();

      if (response.ok) {
        setWeather(data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="weather-card">
        <h1>🌤️ Custom Weather App</h1>
        
        <form onSubmit={fetchWeather}>
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
          <button type="submit">Search</button>
        </form>

        {loading && <p className="loading">Loading weather...</p>}

        {error && <p className="error-message">{error}</p>}

        {weather && (
          <div className="weather-result">
            <h2>{weather.city}, {weather.country}</h2>
            <p className="temp">{weather.temperature}°C</p>
            <p className="desc">{weather.description}</p>
            <div className="details">
              <p>Humidity: <span>{weather.humidity}%</span></p>
              <p>Wind Speed: <span>{weather.windSpeed} m/s</span></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;