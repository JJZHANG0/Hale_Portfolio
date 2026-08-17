import type { Metadata } from "next";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ProjectHero, ProjectMeta, ProjectNav } from "@/components/ProjectParts";
import { BeforeAfter } from "@/components/ProjectInteractions";
import { projectDetails } from "@/data/portfolioData";

export const metadata: Metadata = { title: "Nike / Before They React" };
const project = projectDetails.nike;

export default function NikePage() {
  return (
    <PortfolioShell theme="nike">
      <main className="project-page nike-page page-enter">
        <ProjectHero project={project}><div className="nike-hero-mark" aria-hidden="true"><span>BEFORE</span><span>THEY</span><span>REACT</span></div></ProjectHero>
        <ProjectMeta items={project.meta} />

        <section className="project-section nike-brief">
          <header><p className="eyebrow">01 / The brief</p><h2>Turn “speed” into<br />a brand-owned decision.</h2></header>
          <div className="brief-grid">{project.brief.map((item, index) => <article key={item.label}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.label}</h3><p>{item.text}</p></article>)}</div>
        </section>

        <section className="concept-statement nike-concept"><p>“{project.conceptZh}”</p><h2>{project.conceptEn}</h2><span>Big idea / First-step advantage</span></section>

        <section className="project-section art-direction-section">
          <header><p className="eyebrow">02 / Art direction</p><h2>The body makes<br />the strategy visible.</h2></header>
          <div className="direction-board">
            <div className="athlete-placeholder"><span>ASSET NEEDED</span><strong>Approved athlete / product key visual</strong><i /></div>
            <div className="direction-rules">{project.artDirection.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
            <div className="type-specimen" aria-hidden="true"><span>½ STEP</span><span>IS ENOUGH</span><b>↘</b></div>
          </div>
        </section>

        <section className="project-section workflow-section">
          <header><p className="eyebrow">03 / AIGC workflow</p><h2>Generation → Direction → Final system.</h2></header>
          <BeforeAfter />
          <div className="workflow-checks">{project.workflow.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </section>

        <section className="project-section campaign-section">
          <header><p className="eyebrow">04 / Campaign system</p><h2>One idea. Seven surfaces.</h2><p>Hover or focus to see the composition tighten around the first-step advantage.</p></header>
          <div className="campaign-grid">{project.deliverables.map((item, index) => <button type="button" key={item}><span>{String(index + 1).padStart(2, "0")}</span><div className={`campaign-frame ratio-${index % 4}`}><b>先一步</b><i /></div><strong>{item}</strong></button>)}</div>
        </section>

        <section className="project-section outcome-section">
          <div><p className="eyebrow">05 / Reflection</p><h2>Brand strategy is<br />the constraint that helps.</h2></div>
          <div className="outcome-copy"><p>The campaign rejects generic speed codes in favor of a specific football truth: the attacker wins by making the defender commit first. That idea controls the freeze moments, crop rules, sound hierarchy and campaign copy.</p><blockquote>“Generated frames were rejected when anatomy, product geometry, spatial continuity or the half-step separation could not survive close inspection.”</blockquote><p>Any official production would require licensed Nike assets and final brand approval. This portfolio presentation remains an Academic / Personal Concept Project.</p></div>
        </section>
        <ProjectNav previous={{ href: "/f1", label: "F1" }} next={{ href: "/dimoo", label: "DIMOO" }} />
      </main>
    </PortfolioShell>
  );
}
