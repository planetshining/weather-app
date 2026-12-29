import { useEffect, useState } from 'react';
import './App.css';

type Weather = {
  temperature_2m: number;
  wind_speed_10m: number;
  weather_code: number;
};

function getWeatherIcon(code: number) {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code === 45 || code === 48) return '🌫️';
  if (code >= 51 && code <= 67) return '🌧️';
  if (code >= 71 && code <= 77) return '❄️';
  if (code >= 80 && code <= 82) return '🌦️';
  if (code === 85 || code === 86) return '🌨️';
  if (code >= 95) return '⛈️';
  return '🌈';
}

const CITIES = [
  { name: '서울', lat: 37.5665, lon: 126.978 },
  { name: '고양', lat: 37.656389, lon: 126.835 },
  { name: '수원', lat: 37.263432, lon: 127.028689 },
];

function App() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [city, setCity] = useState(CITIES[0]);

  useEffect(() => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,wind_speed_10m,weather_code&timezone=Asia/Seoul`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => setWeather(data.current));
  }, [city]);

  if (!weather) return <p>날씨 불러오는 중...</p>;

  return (
    <div>
      <p className="weather-icon">{getWeatherIcon(weather.weather_code)}</p>
      <h1>{city.name}시 날씨</h1>
      <p>🌡️ 기온: {weather.temperature_2m}°C</p>
      <p>💨 바람: {weather.wind_speed_10m} km/h</p>
      <div className="weather-button">
        {CITIES.map((item) => (
          <button
            key={item.name}
            onClick={() => setCity(item)}
            className={item.name === city.name ? 'active' : ''}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
