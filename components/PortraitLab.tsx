"use client";

import { useState } from "react";

export function PortraitLab() {
  const [active, setActive] = useState(false);
  return <button type="button" className={`portrait-lab ${active ? "active" : ""}`} onPointerEnter={() => setActive(true)} onPointerLeave={() => setActive(false)} onClick={() => setActive(!active)} aria-label="Interactive portrait placeholder. Hover or tap to reveal AIGC direction layer.">
    <span className="portrait-placeholder"><i /><b /><em /></span>
    <span className="asset-label">PORTRAIT ASSET NEEDED<br /><small>Black &amp; white / 4:5 / high resolution</small></span>
    <span className="scan-copy" aria-hidden="true"><b>HUMAN</b><b>MACHINE</b><b>SELECTION</b><b>DIRECTION</b></span>
    <span className="prompt-coordinates" aria-hidden="true">PROMPT: editorial_portrait<br />CFG 06.5 / SEL 14—01<br />X 0482 / Y 0917</span>
  </button>;
}
