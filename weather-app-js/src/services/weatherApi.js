import { fetchWeatherApi } from "openmeteo";
const URL = "https://api.open-meteo.com/v1/forecast";
// IMPORTANT: the order here must match the variable indices read below.
// relative_humidity_2m was added to your selection because the app shows humidity.
const HOURLY = [
    "temperature_2m",
    "weather_code",
    "rain",
    "wind_speed_10m",
    "temperature_80m",
    "visibility",
    "relative_humidity_2m",
];
export async function fetchForecast(city) {
    const params = {
        latitude: city.lat,
        longitude: city.lon,
        hourly: HOURLY,
        timezone: "auto",
        forecast_days: 2,
    };
    const [response] = await fetchWeatherApi(URL, params);
    const utcOffsetSeconds = response.utcOffsetSeconds();
    const hourly = response.hourly();
    const start = Number(hourly.time());
    const interval = hourly.interval();
    const count = (Number(hourly.timeEnd()) - start) / interval;
    const v = (i) => hourly.variables(i).valuesArray();
    const t2m = v(0), code = v(1), rain = v(2), wind = v(3), t80 = v(4), vis = v(5), hum = v(6);
    const hours = Array.from({ length: count }, (_, i) => ({
        epoch: start + i * interval,
        temperatureC: t2m[i],
        weatherCode: code[i],
        rainMm: rain[i],
        windKmh: wind[i],
        temp80mC: t80[i],
        visibilityM: vis[i],
        humidity: hum[i],
    }));
    const nowSec = Date.now() / 1000;
    let currentIndex = 0;
    hours.forEach((h, i) => { if (h.epoch <= nowSec)
        currentIndex = i; });
    return { elevation: response.elevation(), utcOffsetSeconds, hours, currentIndex };
}
/** Local wall-clock hour (0-23) at the location for a UTC epoch. */
export function localHour(epoch, utcOffsetSeconds) {
    return new Date((epoch + utcOffsetSeconds) * 1000).getUTCHours();
}
