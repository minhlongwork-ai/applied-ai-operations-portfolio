import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Browser,
  LockKey,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import type { EvidenceAsset, Project } from "@/content/site-content";

export type CaseStudyProject = Project;

export type ProjectNavigationItem = Pick<
  Project,
  "slug" | "title" | "category"
>;

type CaseStudyLabels = {
  backToWork: string;
  category: string;
  role: string;
  stack: string;
  status: string;
  demoAccess: string;
  problem: string;
  system: string;
  keyDecisions: string;
  evidence: string;
  visualEvidence: string;
  evidenceKinds: Record<EvidenceAsset["kind"], string>;
  limitations: string;
  nextIteration: string;
  previousProject: string;
  nextProject: string;
};

type CaseStudyProps = {
  locale: "en" | "vi";
  project: CaseStudyProject;
  previousProject: ProjectNavigationItem;
  nextProject: ProjectNavigationItem;
  labels: CaseStudyLabels;
};

export function CaseStudy({
  locale,
  project,
  previousProject,
  nextProject,
  labels,
}: CaseStudyProps) {
  const heroAlt = project.evidenceAssets[0]?.alt ?? project.title;

  return (
    <main id="main-content">
      <div className="page-container">
        <section className="case-hero" aria-labelledby="case-title">
          <div>
            <Link className="text-link" href={`/${locale}#work`}>
              <ArrowLeft aria-hidden size={17} />
              {labels.backToWork}
            </Link>
            <div className="case-status-row" style={{ marginTop: "2.5rem" }}>
              <span
                className="case-status"
                aria-label={`${labels.status}: ${project.status}`}
              >
                {project.status}
              </span>
            </div>
            <p className="eyebrow case-category">{project.category}</p>
            <h1 id="case-title" className="case-title">
              {project.title}
            </h1>
            <p className="case-summary">{project.summary}</p>
            {project.links.length ? (
              <div className="hero-actions">
                {project.links.map((link, index) => (
                  <a
                    key={link.href}
                    className={`button ${index === 0 ? "button-primary" : ""}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden size={16} />
                  </a>
                ))}
              </div>
            ) : null}
            <div className="demo-access-note">
              <Browser aria-hidden size={18} />
              <p>
                <strong>{labels.demoAccess}</strong>
                {project.demoAccess.note}
              </p>
            </div>
          </div>

          <div className="case-visual">
            <Image
              src={project.image}
              alt={heroAlt}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>
        </section>

        <div className="case-body">
          <div className="case-overview">
            <div className="overview-item">
              <span className="detail-label">{labels.category}</span>
              <p>{project.category}</p>
            </div>
            <div className="overview-item">
              <span className="detail-label">{labels.role}</span>
              <p>{project.role}</p>
            </div>
            <div className="overview-item">
              <span className="detail-label">{labels.stack}</span>
              <p>{project.stack.join(", ")}</p>
            </div>
          </div>

          <div className="case-sections">
            <CaseSection title={labels.problem} copy={project.problem} />
            <CaseSection title={labels.system} copy={project.system} />
            <CaseListSection title={labels.keyDecisions} items={project.keyDecisions} />
            <CaseListSection title={labels.evidence} items={project.evidence} />
            <EvidenceGallery
              assets={project.evidenceAssets}
              title={labels.visualEvidence}
              kindLabels={labels.evidenceKinds}
            />
            <CaseSection title={labels.limitations} copy={project.limitations} />
            <CaseSection title={labels.nextIteration} copy={project.nextIteration} />
          </div>

          {project.confidentiality ? (
            <aside className="confidentiality-note">
              <LockKey aria-hidden size={19} />
              <span>{project.confidentiality}</span>
            </aside>
          ) : null}

          <nav
            className="project-pager"
            aria-label={`${labels.previousProject} / ${labels.nextProject}`}
          >
            <Link
              className="project-pager__link project-pager__link--previous"
              href={`/${locale}/work/${previousProject.slug}`}
            >
              <ArrowLeft aria-hidden size={18} />
              <span>
                <small>{labels.previousProject}</small>
                <strong>{previousProject.title}</strong>
              </span>
            </Link>
            <Link
              className="project-pager__link project-pager__link--next"
              href={`/${locale}/work/${nextProject.slug}`}
            >
              <span>
                <small>{labels.nextProject}</small>
                <strong>{nextProject.title}</strong>
              </span>
              <ArrowRight aria-hidden size={18} />
            </Link>
          </nav>
        </div>
      </div>
    </main>
  );
}

function CaseSection({ title, copy }: { title: string; copy: string }) {
  return (
    <section className="case-section">
      <h2>{title}</h2>
      <div className="case-section__content">
        <p>{copy}</p>
      </div>
    </section>
  );
}

function CaseListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="case-section">
      <h2>{title}</h2>
      <div className="case-section__content">
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function EvidenceGallery({
  assets,
  title,
  kindLabels,
}: {
  assets: EvidenceAsset[];
  title: string;
  kindLabels: Record<EvidenceAsset["kind"], string>;
}) {
  return (
    <section className="case-section case-evidence-section">
      <h2>{title}</h2>
      <div className="evidence-gallery">
        {assets.map((asset) => (
          <figure className="evidence-card" data-kind={asset.kind} key={asset.src}>
            <div className="evidence-card__media">
              <Image
                src={asset.src}
                alt={asset.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 44vw, 36vw"
                unoptimized={asset.src.endsWith(".svg")}
              />
            </div>
            <figcaption>
              <span>{kindLabels[asset.kind]}</span>
              <p>{asset.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
