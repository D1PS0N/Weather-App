export const toFahrenheit = (c) => (c * 9) / 5 + 32;
export function formatTemp(celsius, unit) {
    const value = unit === "F" ? toFahrenheit(celsius) : celsius;
    return `${Math.round(value)}°${unit}`;
}
