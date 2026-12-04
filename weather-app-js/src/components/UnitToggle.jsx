import { useSettings } from "../hooks/SettingsContext";
const UNITS = ["C", "F"];
export default function UnitToggle() {
    const { unit, setUnit } = useSettings();
    return (<div className="segmented" role="group" aria-label="Temperature unit">
      {UNITS.map((u) => (<button key={u} type="button" aria-pressed={unit === u} className={unit === u ? "on" : ""} onClick={() => setUnit(u)}>
          °{u}
        </button>))}
    </div>);
}
