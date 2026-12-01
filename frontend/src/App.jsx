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
    <ul>
      {rezepte.map((r) => (
        <li key={r.id}>{r.titel} — {r.minuten} Min, {r.portionen} Portionen</li>
      ))}
    </ul>
  );
}