import { useEffect } from "react";
import { CITIES, DEFAULT_CITY } from "../data/cities";
import { useSettings } from "../hooks/SettingsContext";
import useWeather from "../hooks/useWeather";
import { describeWeather } from "../utils/weatherCodes";
import { localHour } from "../services/weatherApi";
import CitySelect from "../components/CitySelect";
import UnitToggle from "../components/UnitToggle";
import WeatherCard from "../components/WeatherCard";
import HourlyStrip from "../components/HourlyStrip";
export default function Home() {
    const { city: cityName, setCity } = useSettings();
    const city = CITIES.find((c) => c.name === cityName) ?? CITIES.find((c) => c.name === DEFAULT_CITY);
    const { forecast, loading, error, refresh } = useWeather(city);
    // Tint the page by current conditions and local time of day.
    const now = forecast?.hours[forecast.currentIndex];
    const mood = now ? describeWeather(now.weatherCode).mood : "cloud";
    const hour = now && forecast ? localHour(now.epoch, forecast.utcOffsetSeconds) : 12;
    const phase = hour < 6 || hour >= 18 ? "night" : "day";
    useEffect(() => {
        document.body.dataset.sky = `${mood}-${phase}`;
        return () => { delete document.body.dataset.sky; };
    }, [mood, phase]);
    return (<div className="dashboard">
      <h1 className="sr-only">Weather dashboard</h1>
      <div className="controls">
        <CitySelect value={city.name} onChange={setCity}/>
        <div className="field">
          <span className="label">Unit</span>
          <UnitToggle />
        </div>
        <button type="button" className="btn" onClick={refresh} disabled={loading}>Refresh</button>
      </div>

      {loading && !forecast && <p className="status" role="status">Loading weather for {city.name}…</p>}

      {error && (<div className="status error" role="alert">
          <p>Couldn’t load weather for {city.name}. {error}</p>
          <button type="button" className="btn" onClick={refresh}>Try again</button>
        </div>)}

      {forecast && !error && (<div className={loading ? "dim" : ""}>
          <WeatherCard city={city} forecast={forecast}/>
          <HourlyStrip forecast={forecast}/>
        </div>)}
    </div>);
}
