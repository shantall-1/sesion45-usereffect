import React, { useState, useRef } from "react";

export default function Cronometro() {
  const [tiempo, setTiempo] = useState(0); // tiempo en centésimas de segundo
  const [activo, setActivo] = useState(false);
  const intervaloRef = useRef(null);

  // Formatear tiempo a MM:SS:CS
  const formatearTiempo = (centis) => {
    const minutos = Math.floor(centis / 6000);
    const segundos = Math.floor((centis % 6000) / 100);
    const centesimas = centis % 100;
    return `${minutos.toString().padStart(2, "0")}:${segundos
      .toString()
      .padStart(2, "0")}:${centesimas.toString().padStart(2, "0")}`;
  };

  const iniciar = () => {
    if (!activo) {
      setActivo(true);
      intervaloRef.current = setInterval(() => {
        setTiempo((prev) => prev + 1);
      }, 10);
    }
  };

  const pausar = () => {
    setActivo(false);
    clearInterval(intervaloRef.current);
  };

  const reiniciar = () => {
    setActivo(false);
    clearInterval(intervaloRef.current);
    setTiempo(0);
  };

  return (
    // Usando las nuevas clases específicas para el cronómetro
    <div className="crono-container" role="region" aria-label="Cronómetro">
      <h1 className="crono-title">Cronómetro</h1>
      <div
        className="crono-tiempo"
        aria-live="polite"
        aria-atomic="true"
      >
        {formatearTiempo(tiempo)}
      </div>

      <div className="crono-botones">
        <button className="crono-button" onClick={iniciar} disabled={activo}>
          Iniciar
        </button>
        <button
          className="crono-button"
          onClick={pausar}
          disabled={!activo}
        >
          Pausar
        </button>
        <button className="crono-button" onClick={reiniciar}>
          Reiniciar
        </button>
      </div>
    </div>
  );
}
