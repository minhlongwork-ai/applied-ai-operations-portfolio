import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";

type ProjectPreview = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  image: string;
};

type ProjectListProps = {
  locale: "en" | "vi";
  projects: ProjectPreview[];
  viewWorkLabel: string;
};

export function ProjectList({ locale, projects, viewWorkLabel }: ProjectListProps) {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <Reveal key={project.slug}>
          <article className={`project-item ${index % 2 === 1 ? "project-item--reverse" : ""}`}>
            <Link
              className="project-visual"
              href={`/${locale}/work/${project.slug}`}
              aria-label={`${viewWorkLabel}: ${project.title}`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </Link>
            <div className="project-copy">
              <p className="project-number">{String(index + 1).padStart(2, "0")}</p>
              <span className="project-kicker">{project.category}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <ul className="tag-list" aria-label="Technology stack">
                {project.stack.slice(0, 5).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="text-link" href={`/${locale}/work/${project.slug}`}>
                {viewWorkLabel}
                <ArrowRight aria-hidden size={17} />
              </Link>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
