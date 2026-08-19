"use client";

import Image from "next/image";
import { useState } from "react";
import type { StoryboardShot } from "@/data/portfolioData";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function TelemetryLab() {
  const [x, setX] = useState(50);
  return <div className="telemetry-lab" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); setX(Math.round(((event.clientX - rect.left) / rect.width) * 100)); }}>
    <Image className="f1-hero-image" src={`${basePath}/images/f1/selected/hero-driver.png`} alt="Close-up of a racing driver focusing inside the garage before the start" fill priority sizes="(max-width: 768px) 100vw, 52vw" style={{ transform: `scale(1.04) translateX(${(x - 50) * -0.035}px)` }} />
    <div className="f1-hero-shade" aria-hidden="true" />
    <div className="telemetry"><span>SPD <b>{Math.round(218 + x * 1.2)}</b> KM/H</span><span>THR <b>{Math.min(100, 48 + x)}</b>%</span><span>GEAR <b>{Math.max(2, Math.round(x / 14))}</b></span></div>
    <div className="track-line" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} />
  </div>;
}

export function BeforeAfter({ generationImage, directionImage }: { generationImage: string; directionImage: string }) {
  const [value, setValue] = useState(52);
  return <div className="before-after"><div className="compare-stage"><div className="generation-layer"><Image src={`${basePath}${generationImage}`} alt="Wide generated football action frame before art-direction selection" fill sizes="(max-width: 768px) 100vw, 86vw" /><span>01 / WIDE EVIDENCE</span><strong>MOVEMENT<br />WITHOUT HIERARCHY</strong></div><div className="direction-layer" style={{ clipPath: `inset(0 0 0 ${value}%)` }}><Image src={`${basePath}${directionImage}`} alt="Selected football campaign frame showing a clear first-step advantage" fill sizes="(max-width: 768px) 100vw, 86vw" /><span>03 / FINAL DIRECTION</span><strong>½ STEP<br />CREATES SPACE</strong></div><div className="compare-line" style={{ left: `${value}%` }}><span>↔</span></div></div><label>Compare visual evidence and final direction<input type="range" min="10" max="90" value={value} onChange={(e) => setValue(Number(e.target.value))} /></label></div>;
}

export function DimooHero() {
  return <div className="dimoo-hero-visual">
    <div className="dimoo-hero-orbit" aria-hidden="true" />
    <Image src={`${basePath}/images/dimoo/hero-character.png`} alt="DIMOO holding a moon-catching net beside a folded square of night" fill priority sizes="(max-width: 768px) 100vw, 52vw" />
    <span className="dimoo-hero-time" aria-hidden="true">05:59 → 06:00</span>
    <span className="dimoo-hero-note" aria-hidden="true">CHARACTER LOCK<br />NIGHT MATERIAL / 01</span>
  </div>;
}

export function StoryboardSequence({ shots }: { shots: StoryboardShot[] }) {
  return <div className="storyboard-grid">{shots.map((item) => <article key={item.number}><span>{item.number}</span><div className="storyboard-frame"><Image src={`${basePath}${item.image}`} alt={item.alt} fill sizes="(max-width: 768px) 46vw, 19vw" /><b>{item.time}</b></div><strong>{item.title}</strong></article>)}</div>;
}
