import { describeWeather } from "../utils/weatherCodes";
import { formatTemp } from "../utils/temperature";
import { useSettings } from "../hooks/SettingsContext";
export default function WeatherCard({ city, forecast }) {
    const { unit } = useSettings();
    const now = forecast.hours[forecast.currentIndex];
    const { label } = describeWeather(now.weatherCode);
    return (<section className="card" aria-labelledby="place" aria-live="polite">
      <h2 id="place" className="place">{city.name}<span>{Math.round(forecast.elevation)} m above sea level</span></h2>
      <p className="temp">{formatTemp(now.temperatureC, unit)}</p>
      <p className="conditions">{label}</p>
      <dl className="stats">
        <div><dt>Humidity</dt><dd>{Math.round(now.humidity)}%</dd></div>
        <div><dt>Wind</dt><dd>{Math.round(now.windKmh)} km/h</dd></div>
        <div><dt>Rain</dt><dd>{now.rainMm.toFixed(1)} mm</dd></div>
        <div><dt>Visibility</dt><dd>{(now.visibilityM / 1000).toFixed(1)} km</dd></div>
        <div><dt>At 80 m</dt><dd>{formatTemp(now.temp80mC, unit)}</dd></div>
      </dl>
    </section>);
}
