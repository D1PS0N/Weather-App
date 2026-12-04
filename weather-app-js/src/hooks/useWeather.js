import { useState, useEffect, useCallback } from "react";
import { fetchForecast } from "../services/weatherApi";
/** Loads a forecast on mount and whenever the selected city changes. */
export default function useWeather(city) {
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [tick, setTick] = useState(0);
    useEffect(() => {
        let ignore = false; // drop results from a superseded request
        setLoading(true);
        setError(null);
        fetchForecast(city)
            .then((f) => { if (!ignore)
            setForecast(f); })
            .catch((e) => { if (!ignore)
            setError(e instanceof Error ? e.message : "Could not load weather."); })
            .finally(() => { if (!ignore)
            setLoading(false); });
        return () => { ignore = true; };
        // Primitive dependency: object identity can never cause a refetch loop.
    }, [city.name, tick]); // eslint-disable-line react-hooks/exhaustive-deps
    const refresh = useCallback(() => setTick((t) => t + 1), []);
    return { forecast, loading, error, refresh };
}
