import Link from "next/link";
import { PortfolioShell } from "@/components/PortfolioShell";
import { PortraitLab } from "@/components/PortraitLab";
import { capabilities, projects, profile } from "@/data/portfolioData";

export default function Home() {
  return (
    <PortfolioShell>
      <main className="page-enter home-page">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="hero-copy">
            <p className="eyebrow">Portfolio / {profile.graduation} / {profile.fullName}</p>
            <h1 id="home-title">
              <span>{profile.name}</span>
              <span className="hero-role">Creative Designer</span>
              <span className="hero-role ghost">&amp; AIGC Visual Storyteller</span>
            </h1>
            <p className="hero-statement">
              在品牌、影像与生成式人工智能之间，创造可以被看见、被感受、也可以被体验的视觉故事。
            </p>
            <p className="hero-en">{profile.statementEn}</p>
            <div className="hero-actions">
              <Link className="button primary" href="#selected-work">View selected work <span>↘</span></Link>
              <Link className="text-link" href="#about">About me <span>→</span></Link>
            </div>
          </div>
          <PortraitLab />
          <p className="hero-index" aria-hidden="true">01—03</p>
        </section>

        <section className="section selected-work" id="selected-work" aria-labelledby="work-title">
          <header className="section-heading">
            <p className="eyebrow">Selected projects</p>
            <h2 id="work-title">Three ideas.<br />Three visual languages.</h2>
            <p>品牌思维、动态节奏与生成式叙事，在三个概念项目中形成不同的控制系统。</p>
          </header>
          <div className="project-list">
            {projects.map((project) => (
              <Link key={project.slug} href={`/${project.slug}`} className={`home-project ${project.slug}`}>
                <span className="project-number">{project.number}</span>
                <span className="project-main">
                  <span className="project-title">{project.homeTitle}</span>
                  <span className="project-keywords">{project.keywords.join(" / ")}</span>
                </span>
                <span className="project-tags">{project.capabilities.join(" · ")}</span>
                <span className="project-arrow" aria-hidden="true">↗</span>
                <span className="project-visual" aria-hidden="true"><i /><b /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section capability-section" aria-labelledby="capability-title">
          <div className="section-heading compact">
            <p className="eyebrow">From idea to outcome</p>
            <h2 id="capability-title">Direction is the system.</h2>
          </div>
          <ol className="process-line">
            {capabilities.process.map((item, index) => (
              <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>
            ))}
          </ol>
          <div className="capability-grid">
            {capabilities.skills.map((skill, index) => (
              <article key={skill.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section about-preview" id="about" aria-labelledby="about-title">
          <p className="eyebrow">About / approach</p>
          <div>
            <h2 id="about-title">I don’t ask AI for answers.<br />I build conditions for better choices.</h2>
            <p>我对新技术的兴趣并不只是生成一张好看的图片，而是理解如何控制它、筛选它，并把它组织成一个完整的视觉系统。</p>
            <dl>
              <div><dt>Study</dt><dd>{profile.school}</dd></div>
              <div><dt>Based</dt><dd>{profile.city}</dd></div>
              <div><dt>Focus</dt><dd>Brand / Moving Image / AIGC</dd></div>
            </dl>
          </div>
        </section>
      </main>
    </PortfolioShell>
  );
}
