import type { Metadata } from "next";
import Image from "next/image";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ProjectFilmPreview } from "@/components/ProjectFilmPreview";
import { ProjectHero, ProjectMeta, ProjectNav } from "@/components/ProjectParts";
import { BeforeAfter } from "@/components/ProjectInteractions";
import { projectDetails } from "@/data/portfolioData";

export const metadata: Metadata = { title: "Nike / Before They React" };
const project = projectDetails.nike;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const productViews = [
  { src: "/images/nike/product-profile.png", alt: "Pink Nike Mercurial football boot shown in side profile", label: "01 / Silhouette" },
  { src: "/images/nike/product-heel.png", alt: "Pair of Nike Mercurial football boots viewed from the heel", label: "02 / Heel lock" },
  { src: "/images/nike/product-outsole.png", alt: "Iridescent Nike Air Zoom football boot outsole and stud geometry", label: "03 / Traction" },
];

const campaignImages = [
  { src: "/images/nike/action-duel.png", alt: "Attacker in pink football boots facing a defender under stadium lights" },
  { src: "/images/nike/action-lacing.png", alt: "Player tightening the laces of a pink Nike football boot on wet turf" },
  { src: "/images/nike/action-ball.png", alt: "Wet football framed between a player's pink boots before the first touch" },
  { src: "/images/nike/action-breakaway.png", alt: "Attacker accelerating away from a defender across wet stadium turf" },
  { src: "/images/nike/action-score.png", alt: "Football hitting the net after a shot past the goalkeeper" },
  { src: "/images/nike/product-still-life.png", alt: "Pink Nike football boots and ball arranged on a black reflective surface" },
  { src: "/images/nike/action-goal-drive.png", alt: "Attacker carrying the ball toward goal while a defender chases" },
];

export default function NikePage() {
  return (
    <PortfolioShell theme="nike">
      <main className="project-page nike-page page-enter">
        <ProjectHero project={project} canvasLabel="Campaign key visual / First-step advantage"><div className="nike-hero-mark"><Image src={`${basePath}/images/nike/action-sprint.png`} alt="Football attacker in pink boots breaking into a sprint before the defender reacts" fill priority sizes="(max-width: 768px) 100vw, 52vw" /><div className="nike-hero-shade" aria-hidden="true" /><span>BEFORE</span><span>THEY</span><span>REACT</span></div></ProjectHero>
        <ProjectMeta items={project.meta} />

        <ProjectFilmPreview index="01" title="NIKE / BEFORE THEY REACT" duration="50 SEC" src="/videos/nike-final.mp4" poster="/images/nike/action-sprint.png" />

        <section className="project-section nike-brief">
          <header><p className="eyebrow">02 / The brief</p><h2>Turn “speed” into<br />a brand-owned decision.</h2></header>
          <div className="brief-grid">{project.brief.map((item, index) => <article key={item.label}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.label}</h3><p>{item.text}</p></article>)}</div>
        </section>

        <section className="concept-statement nike-concept"><p>“{project.conceptZh}”</p><h2>{project.conceptEn}</h2><span>Big idea / First-step advantage</span></section>

        <section className="project-section art-direction-section">
          <header><p className="eyebrow">03 / Art direction</p><h2>The body makes<br />the strategy visible.</h2></header>
          <div className="direction-board">
            <figure className="athlete-visual"><Image src={`${basePath}/images/nike/action-cut.png`} alt="Football attacker shifting direction to make a defender commit first" fill sizes="(max-width: 768px) 100vw, 54vw" /><figcaption><span>BODY EVIDENCE / 05</span><strong>Shoulder sells the first direction. Support foot releases the second.</strong></figcaption></figure>
            <div className="direction-rules">{project.artDirection.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
            <div className="type-specimen" aria-hidden="true"><span>½ STEP</span><span>IS ENOUGH</span><b>↘</b></div>
          </div>
          <div className="product-truth-grid">{productViews.map((item) => <figure key={item.label}><div><Image src={`${basePath}${item.src}`} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 33vw" /></div><figcaption>{item.label}</figcaption></figure>)}</div>
        </section>

        <section className="project-section workflow-section">
          <header><p className="eyebrow">04 / AIGC workflow</p><h2>Generation → Direction → Final system.</h2></header>
          <BeforeAfter generationImage="/images/nike/action-feint.png" directionImage="/images/nike/action-control.png" />
          <div className="workflow-checks">{project.workflow.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </section>

        <section className="project-section campaign-section">
          <header><p className="eyebrow">05 / Campaign system</p><h2>One idea. Seven surfaces.</h2><p>Hover or focus to see the composition tighten around the first-step advantage.</p></header>
          <div className="campaign-grid">{project.deliverables.map((item, index) => <article key={item} tabIndex={0}><span>{String(index + 1).padStart(2, "0")}</span><div className={`campaign-frame ratio-${index % 4}`}><Image src={`${basePath}${campaignImages[index].src}`} alt={campaignImages[index].alt} fill sizes="(max-width: 768px) 100vw, 35vw" /><b>{index === 5 ? "PRODUCT / TRUTH" : "先一步"}</b><i /></div><strong>{item}</strong></article>)}</div>
        </section>

        <section className="project-section outcome-section">
          <div><p className="eyebrow">06 / Reflection</p><h2>Brand strategy is<br />the constraint that helps.</h2></div>
          <div className="outcome-copy"><p>The campaign rejects generic speed codes in favor of a specific football truth: the attacker wins by making the defender commit first. That idea controls the freeze moments, crop rules, sound hierarchy and campaign copy.</p><blockquote>“Generated frames were rejected when anatomy, product geometry, spatial continuity or the half-step separation could not survive close inspection.”</blockquote><p>Any official production would require licensed Nike assets and final brand approval. This portfolio presentation remains an Academic / Personal Concept Project.</p></div>
        </section>
        <ProjectNav previous={{ href: "/f1", label: "F1" }} next={{ href: "/dimoo", label: "DIMOO" }} />
      </main>
    </PortfolioShell>
  );
}
