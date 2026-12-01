import { useState, useEffect } from 'react'
//import './App.css'

export default function App() {
  const [rezepte, setRezepte] = useState([]);

  useEffect(() => {
    fetch("/api/recipes")            // Vite nimmt "/api" vorm Weiterleiten raus
      .then((r) => r.json())
      .then(setRezepte);
  }, []);

  return (
    <main className="container">
      <h1>Meine Rezepte</h1>
      <ul className="rezept-liste">
        {rezepte.map((r) => (
          <li key={r.id} className="rezept-karte">
            <span className="rezept-titel">{r.titel}</span>
            <div className="rezept-meta">
              <span className="badge">{r.minuten} Min.</span>
              <span className="badge">{r.portionen} Portionen</span>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}