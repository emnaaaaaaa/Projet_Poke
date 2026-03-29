import React, { useEffect, useRef, useState } from "react";

export default function ClickCatchGame({ pokemonImg, rarete, onDone }) {
  const [clicks, setClicks] = useState(0);
  const [running, setRunning] = useState(false);

  const ref = useRef(null);
  const tRef = useRef(0);
  const posRef = useRef({ x: 40, y: 25, vx: 1.2, vy: 0.9 });

  useEffect(() => {
    let raf;
    function loop() {
      if (!running) return;

      tRef.current += 0.016;
      const el = ref.current;
      if (!el) return;

      const speed = Math.max(0.4, Math.min(3, Number(rarete.vitesse || 1)));
      let { x, y, vx, vy } = posRef.current;

      if (!rarete.bouge || rarete.trajectoire === "static") {
        x = 20; y = 22;
      } else if (rarete.trajectoire === "line") {
        x += vx * speed; y += vy * speed;
        if (x < 5 || x > 90) vx *= -1;
        if (y < 5 || y > 55) vy *= -1;
      } else if (rarete.trajectoire === "orbit") {
        const cx = 50, cy = 28, r = 18;
        x = cx + Math.cos(tRef.current * speed) * r;
        y = cy + Math.sin(tRef.current * speed) * (r * 0.6);
      } else if (rarete.trajectoire === "zigzag") {
        x += vx * speed;
        y = 22 + Math.sin(tRef.current * speed * 3) * 10;
        if (x < 5 || x > 90) vx *= -1;
      }

      posRef.current = { x, y, vx, vy };
      el.style.left = `${x}%`;
      el.style.top = `${y}%`;

      raf = requestAnimationFrame(loop);
    }

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, rarete]);

  function start() {
    setClicks(0);
    setRunning(true);
  }

  function clickPokemon() {
    if (!running) return;
    const next = clicks + 1;
    setClicks(next);
    if (next >= Number(rarete.nombre_click)) {
      setRunning(false);
      onDone({ clicks: next });
    }
  }

  return (
    <div className="gameLayer">
      <div className="hud">
        <div className="chip">Clics: <b>{clicks}</b> / {rarete.nombre_click}</div>
        {!running ? (
          <button className="btn" onClick={start}>Catch</button>
        ) : (
          <div className="muted">Clique le Pokémon !</div>
        )}
      </div>

      <img ref={ref} className={`wildPokemon ${running ? "alive" : ""}`} src={pokemonImg} alt="pokemon" onClick={clickPokemon} />
    </div>
  );
}