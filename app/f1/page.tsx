import type { Metadata } from "next";
import Image from "next/image";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ProjectFilmPreview } from "@/components/ProjectFilmPreview";
import { ProjectHero, ProjectMeta, ProjectNav, PromptExperiment } from "@/components/ProjectParts";
import { TelemetryLab } from "@/components/ProjectInteractions";
import { projectDetails } from "@/data/portfolioData";

export const metadata: Metadata = { title: "F1 / Beyond the Limit" };
const project = projectDetails.f1;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function F1Page() {
  return (
    <PortfolioShell theme="f1">
      <main className="project-page f1-page page-enter">
        <ProjectHero project={project}><TelemetryLab /></ProjectHero>
        <ProjectMeta items={project.meta} />

        <ProjectFilmPreview index="01" title="F1 / BEYOND THE LIMIT" duration="81 SEC" src="/videos/f1-final.mp4" poster="/images/f1/selected/hero-driver.png" />

        <section className="project-section overview-grid" id="overview">
          <div><p className="eyebrow">02 / Project overview</p><h2>Speed attracts.<br />Teamwork makes it matter.</h2></div>
          <div className="overview-copy">
            {project.overview.map((item) => <article key={item.label}><h3>{item.label}</h3><p>{item.text}</p></article>)}
          </div>
        </section>

        <section className="concept-statement f1-concept">
          <p>“{project.conceptZh}”</p><h2>{project.conceptEn}</h2><span>Core concept / 2026</span>
        </section>

        <section className="project-section research-section">
          <header><p className="eyebrow">03 / Visual research</p><h2>From racing evidence<br />to visual grammar.</h2></header>
          <div className="research-map f1-research">
            {project.research.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><div className="f1-research-image"><Image src={`${basePath}${item.image}`} alt={item.alt} fill sizes="(max-width: 768px) 50vw, 20vw" /></div><h3>{item.title}</h3><p>{item.text}</p></article>)}
            <div className="research-output"><span>OUTPUT</span><strong>WAIT → BURST<br />RISK → TRUST<br />NOISE → SILENCE</strong></div>
          </div>
          <figure className="source-figure">
            <Image src={`${basePath}/images/f1/source-01.png`} alt="F1 60-second audio-visual intensity curve from silence to lights out, rain, pit stop, final duel and aftermath" width={1657} height={669} loading="lazy" sizes="(max-width: 900px) 100vw, 86vw" />
            <figcaption>Source artifact / Audio–visual intensity curve from the attached proposal.</figcaption>
          </figure>
        </section>

        <section className="project-section experiment-section">
          <header><p className="eyebrow">04 / AIGC experiment</p><h2>A controlled experiment,<br />not a lucky prompt.</h2></header>
          <PromptExperiment accent="red" referenceImage={{ src: "/images/f1/selected/experiment-reference.png", alt: "Formula racing car isolated on an empty circuit at warm sunset" }} selectedImage={{ src: "/images/f1/selected/experiment-selected.png", alt: "Two Formula racing cars fighting for position in heavy rain" }} />
        </section>

        <section className="project-section motion-section">
          <header><p className="eyebrow">05 / Motion sequence</p><h2>60 seconds / 28 shots / 5 emotional states.</h2></header>
          <div className="motion-track">
            {project.sequence.map((step) => <article key={step.time}><span>{step.time}</span><div className="motion-frame"><Image src={`${basePath}${step.image}`} alt={step.alt} fill sizes="(max-width: 768px) 70vw, 22vw" /></div><h3>{step.title}</h3><p>{step.note}</p></article>)}
          </div>
        </section>

        <section className="project-section outcome-section">
          <div><p className="eyebrow">06 / Outcome & reflection</p><h2>One drives.<br />A whole team races.</h2></div>
          <div className="outcome-copy">
            <p>The final system is planned as a 60s master with 30s, 15s and 6s cutdowns, plus horizontal and vertical adaptations. AI is assigned to original worlds, atmosphere and motion previsualization; human direction owns continuity, racing logic, editing rhythm and every final brand decision.</p>
            <blockquote>“AI can create spectacle. Direction decides what the spectacle means.”</blockquote>
            <p>Next iteration: validate the 28-shot animatic with a racing specialist, lock the vehicle bible, and complete the edit, motion and sound pass with technically reviewed frames.</p>
          </div>
        </section>
        <ProjectNav previous={{ href: "/dimoo", label: "DIMOO" }} next={{ href: "/nike", label: "Nike" }} />
      </main>
    </PortfolioShell>
  );
}
