import { useState, useEffect } from "react";
/** useState mirrored to localStorage: lazy read once, write only on change. */
export default function useLocalStorage(key, initial) {
    const [value, setValue] = useState(() => {
        try {
            const raw = window.localStorage.getItem(key);
            return raw !== null ? JSON.parse(raw) : initial;
        }
        catch {
            return initial;
        }
    });
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        }
        catch {
            /* storage blocked or full: keep working in memory */
        }
    }, [key, value]);
    return [value, setValue];
}
