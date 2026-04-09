import React from "react";
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Cargando...");
  const [hostname, setHostname] = useState("N/A");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Llamar al backend a través de HAProxy en /api/hello
    fetch("/api/hello")
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
        setHostname(data.hostname);
        setLoading(false);
      })
      .catch((err) => {
        setMessage("Error al conectar con el backend");
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "3rem", fontFamily: "Arial, sans-serif" }}>
      <h1>React + FastAPI + HAProxy</h1>
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div style={{ marginTop: "2rem" }}>
          <p style={{ fontSize: "1.2rem" }}>{message}</p>
          <p style={{ fontSize: "1rem", color: "#666" }}>
            Contenedor: <strong>{hostname}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
