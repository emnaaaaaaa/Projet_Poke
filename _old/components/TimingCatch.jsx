import React, { useEffect, useMemo, useRef, useState } from "react";
import { clamp } from "../lib/utils.js";

/**
 * Mini-jeu timing:
 * - pos bouge 0..1..0 (aller/retour)
 * - stop => succès si pos dans [targetStart, targetEnd]
 */
export default function TimingCatch({
  planetDifficulty,   // 0.10..0.72
  baseChance,         // 0.05..0.85 (calculé via PokéAPI)
  triesLeft,
  onResult,           // (success:boolean, accuracy:number) => void
}) {
  const [running, setRunning] = useState(false);
  const [pos, setPos] = useState(0);     // 0..1
  const dirRef = useRef(1);              // 1 ou -1
  const rafRef = useRef(null);
  const lastRef = useRef(null);

  // Zone à viser : plus planète dure => plus petite
  const targetWidth = useMemo(() => {
    // base 0.28, réduit avec difficulté
    return clamp(0.28 - planetDifficulty * 0.22, 0.08, 0.28);
  }, [planetDifficulty]);

  // Zone centrée aléatoirement à chaque "run"
  const [targetCenter, setTargetCenter] = useState(0.5);
  useEffect(() => {
    if (running) {
      // centre entre [width/2 .. 1-width/2]
      const margin = targetWidth / 2;
      const c = margin + Math.random() * (1 - margin * 2);
      setTargetCenter(c);
    }
  }, [running, targetWidth]);

  const targetStart = clamp(targetCenter - targetWidth / 2, 0, 1);
  const targetEnd = clamp(targetCenter + targetWidth / 2, 0, 1);

  // Vitesse : plus dure => plus rapide. baseChance peut aussi influencer légèrement.
  const speed = useMemo(() => {
    // 0.7 .. 2.2 environ
    return 0.75 + planetDifficulty * 2.0 + (1 - baseChance) * 0.4;
  }, [planetDifficulty, baseChance]);

  function loop(ts) {
    if (!lastRef.current) lastRef.current = ts;
    const dt = (ts - lastRef.current) / 1000; // seconds
    lastRef.current = ts;

    setPos((p) => {
      let next = p + dirRef.current * speed * dt;
      if (next >= 1) { next = 1; dirRef.current = -1; }
      if (next <= 0) { next = 0; dirRef.current = 1; }
      return next;
    });

    rafRef.current = requestAnimationFrame(loop);
  }

  function start() {
    if (triesLeft <= 0) return;
    setRunning(true);
    lastRef.current = null;
    rafRef.current = requestAnimationFrame(loop);
  }

  function stop() {
    if (!running) return;
    setRunning(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const success = pos >= targetStart && pos <= targetEnd;

    // accuracy = 1 au centre, 0 aux bords, <0 hors zone
    const distToCenter = Math.abs(pos - targetCenter);
    const accuracy = clamp(1 - distToCenter / (targetWidth / 2), 0, 1);

    onResult(success, accuracy);
  }

  // touche espace pour stop
  useEffect(() => {
    function onKey(e) {
      if (e.code === "Space") {
        e.preventDefault();
        if (!running) start();
        else stop();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [running, triesLeft, start, stop]);

  return (
    <div className="timingBox">
      <div className="row">
        <div className="chip">Tentatives: <b>{triesLeft}</b></div>
        <div className="muted">Espace: start/stop</div>
      </div>

      <div className="timingBar">
        <div
          className="timingTarget"
          style={{
            left: `${targetStart * 100}%`,
            width: `${targetWidth * 100}%`,
          }}
        />
        <div
          className="timingNeedle"
          style={{ left: `${pos * 100}%` }}
        />
      </div>

      <div className="row">
        {!running ? (
          <button className="btn" onClick={start} disabled={triesLeft <= 0}>
            Start
          </button>
        ) : (
          <button className="btn" onClick={stop}>
            Stop
          </button>
        )}
      </div>
    </div>
  );
}