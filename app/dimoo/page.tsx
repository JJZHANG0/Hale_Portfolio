import type { Metadata } from "next";
import Image from "next/image";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ProjectFilmPreview } from "@/components/ProjectFilmPreview";
import { ProjectHero, ProjectMeta, ProjectNav } from "@/components/ProjectParts";
import { DimooHero, StoryboardSequence } from "@/components/ProjectInteractions";
import { projectDetails } from "@/data/portfolioData";

export const metadata: Metadata = { title: "DIMOO / Fold the Night" };
const project = projectDetails.dimoo;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function DimooPage() {
  return (
    <PortfolioShell theme="dimoo">
      <main className="project-page dimoo-page page-enter">
        <ProjectHero project={project} canvasLabel="Character study / DIMOO and the folded night"><DimooHero /></ProjectHero>
        <ProjectMeta items={project.meta} />

        <section className="project-section story-premise">
          <p className="eyebrow">01 / Story premise</p>
          <div><h2>Before dawn, the whole night becomes small enough to keep.</h2><p>{project.premise}</p><p className="story-en">“Dreams do not disappear. They are simply kept safe.”</p></div>
        </section>

        <section className="project-section script-section">
          <header><p className="eyebrow">02 / 30-second structure</p><h2>A quiet visual poem<br />in seven beats.</h2></header>
          <ol className="script-timeline">{project.timeline.map((step, index) => <li key={step.time}><span>{step.time}</span><i /><div><b>{step.title}</b><p>{step.note}</p></div>{index < project.timeline.length - 1 && <em aria-hidden="true">→</em>}</li>)}</ol>
        </section>

        <section className="project-section storyboard-section" id="storyboard">
          <header><p className="eyebrow">03 / Storyboard sequence</p><h2>18 selected visual frames.</h2><p>A curated narrative sequence developed from the generated DIMOO material—from the first lifted corner at 05:59 to the final preserved-dream message.</p></header>
          <StoryboardSequence shots={project.shots} />
        </section>

        <section className="project-section material-section">
          <header><p className="eyebrow">04 / Material study</p><h2>Emotion needs<br />physical rules.</h2></header>
          <div className="material-grid">{project.materials.map((item, index) => <article key={item.name} className={`material-${index + 1}`}><div><Image src={`${basePath}${item.image}`} alt={item.alt} fill sizes="(max-width: 420px) 100vw, (max-width: 768px) 50vw, 20vw" /><span>0{index + 1}</span></div><h3>{item.name}</h3><p>{item.note}</p></article>)}</div>
          <figure className="source-figure dimoo-source"><Image src={`${basePath}/images/dimoo/source-01.png`} alt="DIMOO folding rule diagram showing lift, fold, keep and reopen" width={1260} height={542} loading="lazy" sizes="(max-width: 900px) 100vw, 86vw" /><figcaption>Source artifact / The folding rule from the attached proposal.</figcaption></figure>
        </section>

        <section className="project-section production-section">
          <header><p className="eyebrow">05 / AIGC production workflow</p><h2>Build continuity<br />before spectacle.</h2></header>
          <ol className="production-steps">{project.production.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong></li>)}</ol>
          <div className="dimoo-process-grid">
            <figure><Image src={`${basePath}/images/dimoo/process-board.png`} alt="DIMOO AIGC process board showing generated frames connected across a visual workflow canvas" width={1024} height={576} loading="lazy" sizes="(max-width: 768px) 100vw, 58vw" /><figcaption>Process evidence / Generation, selection and sequence mapping.</figcaption></figure>
            <figure><Image src={`${basePath}/images/dimoo/character-turnaround.png`} alt="DIMOO character consistency sheet with front, side and back views" width={1000} height={666} loading="lazy" sizes="(max-width: 768px) 100vw, 34vw" /><figcaption>Character lock / Front, profile and back-view continuity reference.</figcaption></figure>
          </div>
          <div className="continuity-bible"><div><p className="eyebrow">Continuity bible</p><h3>One room. One fold direction. One material logic.</h3></div><ul><li>05:59 → 06:00, night never returns</li><li>Moon enters the first crease and does not reappear</li><li>DIMOO remains 12–16 cm across every shot</li><li>Blue square remains 4 cm with a soft glowing edge</li></ul></div>
        </section>

        <ProjectFilmPreview index="06" title="DIMOO / FOLD THE NIGHT" duration="47 SEC" sourceId="export/UzFfBgAAxJegUEtzTSThk8zT4DCauZXlfNTKOBeeHvRH_qm6Uw" src="/videos/dimoo-final.mp4" poster="/images/dimoo/storyboard/shot-01.png" />

        <section className="project-section outcome-section dimoo-outcome">
          <div><p className="eyebrow">07 / Final reflection</p><h2>AI makes wonder.<br />People give it meaning.</h2></div>
          <div className="outcome-copy"><p>The project is valuable not because it generates a night sky, but because it turns one impossible material rule into a complete emotional story. The most important frame is not the city-scale fold; it is the small gesture of pressing the pocket flat.</p><blockquote>“Restraint carries more feeling than another layer of spectacle.”</blockquote><p>Next: refine transitions between the selected frames, validate character scale across close-ups, and complete the edit and sound pass.</p></div>
        </section>
        <ProjectNav previous={{ href: "/nike", label: "Nike" }} next={{ href: "/f1", label: "F1" }} />
      </main>
    </PortfolioShell>
  );
}
