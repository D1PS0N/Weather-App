const stack = [
    ["React 18", "Component UI, with hooks for state and side effects."],
    ["React Router 6", "Client-side routing between Weather, About and Contact."],
    ["Open-Meteo REST API", "Live current-conditions data, no API key needed."],
    ["Fetch + AbortController", "Asynchronous requests that cancel when you switch cities."],
    ["localStorage", "Keeps your city, unit and theme across refreshes and restarts."],
    ["Vite", "Dev server and production build."],
];
export default function About() {
    return (<article className="prose">
      <h1>About Skyline</h1>
      <p>
        Skyline is a small client-side weather app. Everything runs in your browser: it asks a public
        weather API for current conditions and remembers your preferences locally.
      </p>
      <h2>Build stack</h2>
      <ul className="stack">
        {stack.map(([name, desc]) => (<li key={name}><strong>{name}</strong><span>{desc}</span></li>))}
      </ul>
    </article>);
}
