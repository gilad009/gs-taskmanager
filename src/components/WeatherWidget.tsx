import { useEffect, useState } from 'react';
import './WeatherWidget.css';

type WeatherData = {
    name: string;
    main: { temp: number };
    weather: { description: string }[];
}

export default function WeatherWidget({ city }: { city: string }) {
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

    useEffect(() => {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=f9fc8c3a62c4d235fd549fe8c773d2d1`)
            .then(res => res.json())
            .then(data => setWeatherData(data))
    }, [city]);

    if (!weatherData) return null;

    return (
        <div className="weather-widget">
            <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            />
            <div className="weather-info">
                <div className="weather-city">{weatherData.name}</div>
                <div className="weather-temp">{Math.round(weatherData.main.temp)}°C</div>
                <div className="weather-description">{weatherData.weather[0].description}</div>
            </div>
        </div>
    )
}