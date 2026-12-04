import { createContext, useContext, useEffect, useMemo } from "react";
import useLocalStorage from "./useLocalStorage";
import { DEFAULT_CITY } from "../data/cities";
const SettingsContext = createContext(null);
export function SettingsProvider({ children }) {
    const [unit, setUnit] = useLocalStorage("weather:unit", "C");
    const [theme, setTheme] = useLocalStorage("weather:theme", "light");
    const [city, setCity] = useLocalStorage("weather:city", DEFAULT_CITY);
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);
    const value = useMemo(() => ({ unit, setUnit, theme, setTheme, city, setCity }), [unit, theme, city, setUnit, setTheme, setCity]);
    return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
export function useSettings() {
    const ctx = useContext(SettingsContext);
    if (!ctx)
        throw new Error("useSettings must be used inside <SettingsProvider>");
    return ctx;
}
