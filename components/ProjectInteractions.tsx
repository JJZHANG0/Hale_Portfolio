"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { StoryboardShot } from "@/data/portfolioData";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function TelemetryLab() {
  const [x, setX] = useState(50);
  return <div className="telemetry-lab" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); setX(Math.round(((event.clientX - rect.left) / rect.width) * 100)); }}>
    <div className="speed-ghost" style={{ transform: `translateX(${(x - 50) * 0.18}px)` }}><i /><b /></div>
    <div className="telemetry"><span>SPD <b>{Math.round(218 + x * 1.2)}</b> KM/H</span><span>THR <b>{Math.min(100, 48 + x)}</b>%</span><span>GEAR <b>{Math.max(2, Math.round(x / 14))}</b></span></div>
    <div className="track-line" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} />
  </div>;
}

export function BeforeAfter() {
  const [value, setValue] = useState(52);
  return <div className="before-after"><div className="compare-stage"><div className="generation-layer"><span>01 / GENERATION</span><strong>RAW MOVEMENT<br />UNRESOLVED SYSTEM</strong><i /></div><div className="direction-layer" style={{ clipPath: `inset(0 0 0 ${value}%)` }}><span>03 / FINAL DIRECTION</span><strong>½ STEP<br />CREATES SPACE</strong><i /></div><div className="compare-line" style={{ left: `${value}%` }}><span>↔</span></div></div><label>Compare generation and final direction<input type="range" min="10" max="90" value={value} onChange={(e) => setValue(Number(e.target.value))} /></label></div>;
}

export function FoldNight() {
  const [fold, setFold] = useState(18);
  const drag = useRef(false);
  const update = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current && event.type !== "pointermove") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setFold(Math.max(10, Math.min(72, ((rect.right - event.clientX) / rect.width) * 100)));
  };
  return <div className="fold-night" onPointerMove={update} onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); update(e); }} onPointerUp={() => { drag.current = false; setFold(18); }} onPointerCancel={() => { drag.current = false; setFold(18); }}>
    <div className="dawn-layer"><span>06:00</span><b>DAWN IS<br />ALREADY HERE</b></div><div className="night-sheet" style={{ clipPath: `polygon(0 0, ${100 - fold}% 0, 100% ${fold}%, 100% 100%, 0 100%)` }}><i className="moon" /><i className="stars" /><span>05:59</span></div><button type="button" className="fold-handle" style={{ width: `${fold}%`, height: `${fold}%` }} aria-label="Drag the corner to fold the night">FOLD ↘</button>
  </div>;
}

export function StoryboardSequence({ shots }: { shots: StoryboardShot[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((current) => current === null || current >= shots.length - 1 ? 0 : current + 1), 1100);
    return () => window.clearInterval(timer);
  }, [playing, shots.length]);
  useEffect(() => {
    if (active !== null) closeButtonRef.current?.focus();
  }, [active]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (active === null) return;
      if (event.key === "Escape") { setActive(null); setPlaying(false); }
      if (event.key === "ArrowRight") setActive((active + 1) % shots.length);
      if (event.key === "ArrowLeft") setActive((active - 1 + shots.length) % shots.length);
      if (event.key === " ") { event.preventDefault(); setPlaying((value) => !value); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, shots.length]);
  const shot = active === null ? null : shots[active];
  return <>
    <div className="storyboard-controls"><button className="button dimoo-button" type="button" onClick={() => { setActive(0); setPlaying(true); }}>Play sequence <span>▶</span></button><p>{shots.length} selected frames / 1.1 sec per frame / Space to pause</p></div>
    <div className="storyboard-grid">{shots.map((item, index) => <button type="button" key={item.number} onClick={() => setActive(index)}><span>{item.number}</span><div className="storyboard-frame"><Image src={`${basePath}${item.image}`} alt={item.alt} fill sizes="(max-width: 768px) 46vw, 19vw" /><b>{item.time}</b></div><strong>{item.title}</strong></button>)}</div>
    {shot && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Storyboard shot ${shot.number}`}><button ref={closeButtonRef} className="lightbox-close" type="button" onClick={() => { setActive(null); setPlaying(false); }} aria-label="Close lightbox">Close ×</button><button className="lightbox-prev" type="button" onClick={() => setActive((active! - 1 + shots.length) % shots.length)} aria-label="Previous shot">←</button><div className="lightbox-content"><div className="lightbox-frame"><Image src={`${basePath}${shot.image}`} alt={shot.alt} fill priority sizes="(max-width: 768px) 84vw, 55vw" /><span>SHOT {shot.number}</span></div><div><p className="eyebrow">Shot {shot.number} / {shot.time}</p><h3>{shot.title}</h3><dl><div><dt>Frame</dt><dd>{shot.frame}</dd></div><div><dt>Camera</dt><dd>{shot.camera}</dd></div><div><dt>Sound</dt><dd>{shot.sound}</dd></div><div><dt>Execution</dt><dd>{shot.note}</dd></div></dl><button type="button" onClick={() => setPlaying(!playing)}>{playing ? "Pause sequence Ⅱ" : "Play sequence ▶"}</button></div></div><button className="lightbox-next" type="button" onClick={() => setActive((active! + 1) % shots.length)} aria-label="Next shot">→</button></div>}
  </>;
}
