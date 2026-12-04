import { describeWeather } from "../utils/weatherCodes";
import { formatTemp } from "../utils/temperature";
import { useSettings } from "../hooks/SettingsContext";
import { localHour } from "../services/weatherApi";
export default function HourlyStrip({ forecast }) {
    const { unit } = useSettings();
    const upcoming = forecast.hours.slice(forecast.currentIndex, forecast.currentIndex + 12);
    return (<section aria-labelledby="hourly-h" className="hourly">
      <h2 id="hourly-h">Next 12 hours</h2>
      <div className="hourly-scroll" tabIndex={0} role="region" aria-label="Hourly forecast, scrollable">
        <ul>
          {upcoming.map((h, i) => (<li key={h.epoch}>
              <span className="h-time">{i === 0 ? "Now" : `${String(localHour(h.epoch, forecast.utcOffsetSeconds)).padStart(2, "0")}:00`}</span>
              <span className="h-temp">{formatTemp(h.temperatureC, unit)}</span>
              <span className="h-desc">{describeWeather(h.weatherCode).label}</span>
              <span className="h-rain">{h.rainMm.toFixed(1)} mm</span>
            </li>))}
        </ul>
      </div>
    </section>);
}
