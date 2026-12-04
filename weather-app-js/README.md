# Skyline Weather

A responsive, client-side multi-page weather app built with **React 18**, **React Router 6** and **Vite**.

## Features

- **Routing** (`react-router-dom`): `/` dashboard, `/about` build stack, `/contact` accessible form (paired `<label>`/`<input>`/`<textarea>`), plus a 404 route. A shared `<Navbar>` uses `<NavLink>`, so navigation never reloads the page.
- **Live weather**: fetches the default city on mount (`useEffect`), and again whenever the `<select>` changes. Shows temperature, humidity and conditions (plus feels-like and wind).
- **Persistent settings**: temperature unit (°C/°F), theme (light/dark) and last-selected city are stored in `localStorage` through a reusable `useLocalStorage` hook and survive refreshes and restarts.
- **Robustness**: in-flight requests are cancelled with `AbortController` when the city changes or the component unmounts; loading and error states (with retry) are handled.

## API choice: Open-Meteo (official `openmeteo` SDK)

[Open-Meteo](https://open-meteo.com/) is free for non-commercial use, works from the browser and needs **no API key**. Data is fetched with `fetchWeatherApi` from the `openmeteo` package in `src/services/weatherApi.ts`.

Hourly variables requested (order matters, it must match the index reads): `temperature_2m`, `weather_code`, `rain`, `wind_speed_10m`, `temperature_80m`, `visibility`, plus `relative_humidity_2m` (added so the app can show humidity).

Locations live in `src/data/cities` (Kathmandu, London, Sydney, Tokyo, New York). Add more by appending a line with name, country, lat and lon.

**Environment variables / API keys: none required.**

## Local setup

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build
```

## Project structure

```
src/
├── main.jsx                  # Router + SettingsProvider bootstrap
├── App.jsx                   # Navbar + route table
├── styles.css                # Theme variables, layout, responsive rules
├── components/               # Navbar, CitySelect, UnitToggle, WeatherCard
├── pages/                    # Home, About, Contact, NotFound
├── hooks/
│   ├── useLocalStorage.js    # useState mirrored to localStorage
│   ├── SettingsContext.jsx   # unit / theme / city shared via context
│   └── useWeather.js         # fetch lifecycle: loading, error, refresh
├── services/weatherApi.js    # REST call + response normalisation
├── data/cities.js            # city list with coordinates
└── utils/                    # WMO code labels, temperature conversion
```

## Avoiding infinite render loops

- `useLocalStorage` reads storage once via a lazy `useState` initializer and writes in an effect keyed on `[key, value]`.
- `useWeather`'s effect depends on the primitive `city.name` (and a refresh counter), never on a freshly created object or function.
- The context value is memoised with `useMemo`.
- Weather is stored in °C and converted at render time, so toggling the unit does not trigger a network request.

## Deployment note

The app uses `BrowserRouter`. On static hosts, configure a fallback to `index.html` so deep links such as `/about` work on refresh (Netlify: `/* /index.html 200`; Vercel: a rewrite to `/`).
