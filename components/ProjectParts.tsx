import Image from "next/image";
import Link from "next/link";
import type { ProjectDetail } from "@/data/portfolioData";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ProjectHero({ project, children, canvasLabel = "Interactive study / Move or touch" }: { project: ProjectDetail; children?: React.ReactNode; canvasLabel?: string }) {
  return <section className="project-hero" aria-labelledby="project-title">
    <div className="project-hero-copy"><p className="eyebrow">{project.type}</p><h1 id="project-title"><span>{project.title}</span><small>{project.subtitle}</small></h1><p className="project-declaration">{project.declaration}</p><span className="concept-badge">Academic / Personal Concept Project</span></div>
    <div className="project-hero-canvas">{children}<span className="canvas-label">{canvasLabel}</span></div>
    <a className="scroll-cue" href="#overview" aria-label="Scroll to project overview">Scroll <span>↓</span></a>
  </section>;
}

export function ProjectMeta({ items }: { items: Array<{ label: string; value: string }> }) {
  return <dl className="project-meta">{items.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>;
}

export function PromptExperiment({ accent, referenceImage, selectedImage }: { accent: string; referenceImage: { src: string; alt: string }; selectedImage: { src: string; alt: string } }) {
  return <div className={`prompt-lab ${accent}`}>
    <div className="prompt-code"><div><span>PROMPT / 04</span><span>LOCKED</span></div><p><b>[SUBJECT]</b> original open-wheel race car, carbon black</p><p><b>[CAMERA]</b> 35mm low tracking, lateral motion axis</p><p><b>[LIGHT]</b> rain, cold pit light, controlled specular</p><p><b>[ACTION]</b> decisive braking, stable vehicle geometry</p><p><b>[AVOID]</b> melted bodywork, random marks, lateral blur</p></div>
    <div className="experiment-variants"><article className="reference"><span>REFERENCE / 12</span><div><Image src={`${basePath}${referenceImage.src}`} alt={referenceImage.alt} fill sizes="(max-width: 768px) 50vw, 28vw" /></div><p>Warm stillness establishes vehicle silhouette, track axis and the calm before pressure.</p></article><article className="selected"><span>SELECT / 18</span><div><Image src={`${basePath}${selectedImage.src}`} alt={selectedImage.alt} fill sizes="(max-width: 768px) 50vw, 28vw" /></div><p>Stable contact, readable spray and a clear duel survive the high-energy crop.</p></article></div>
    <ol>{["Asset lock", "Camera variable", "Motion test", "Human selection", "Post-production"].map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol>
  </div>;
}

export function ProjectNav({ previous, next }: { previous: { href: string; label: string }; next: { href: string; label: string } }) {
  return <nav className="project-navigation" aria-label="Project navigation"><Link href={previous.href}><span>Previous project</span><strong>← {previous.label}</strong></Link><Link className="back-home" href="/"><span>Index</span><strong>Back home</strong></Link><Link href={next.href}><span>Next project</span><strong>{next.label} →</strong></Link></nav>;
}
