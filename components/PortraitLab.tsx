"use client";

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/portfolioData";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function PortraitLab() {
  const [active, setActive] = useState(false);
  return <button type="button" className={`portrait-lab ${active ? "active" : ""}`} onPointerEnter={() => setActive(true)} onPointerLeave={() => setActive(false)} onClick={() => setActive(!active)} aria-label="Interactive black and white portrait. Hover or tap to reveal the AIGC direction layer.">
    <span className="portrait-placeholder"><Image src={`${basePath}/images/profile/portrait.png`} alt={`${profile.fullName}（${profile.name}）的黑白艺术肖像`} fill priority sizes="(max-width: 768px) 90vw, 48vw" /><i /><b /><em /></span>
    <span className="asset-label">PORTRAIT / {profile.graduation}<br /><small>Human presence, directed through light</small></span>
    <span className="scan-copy" aria-hidden="true"><b>HUMAN</b><b>MACHINE</b><b>SELECTION</b><b>DIRECTION</b></span>
    <span className="prompt-coordinates" aria-hidden="true">PROMPT: editorial_portrait<br />CFG 06.5 / SEL 14—01<br />X 0482 / Y 0917</span>
  </button>;
}
