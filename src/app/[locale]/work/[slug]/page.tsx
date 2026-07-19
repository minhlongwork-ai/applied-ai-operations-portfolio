import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study";
import {
  getProject,
  isLocale,
  locales,
  projects,
  projectSlugs,
  siteContent,
} from "@/content/site-content";
import { getSiteUrl } from "@/lib/site-url";

type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) => projectSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) return {};

  const project = getProject(localeParam, slug);
  if (!project) return {};

  const siteUrl = getSiteUrl();
  const canonical = new URL(`/${localeParam}/work/${slug}`, siteUrl).toString();
  const socialImage = new URL(
    `/images/social/open-graph-${localeParam}.jpg`,
    siteUrl,
  ).toString();

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical,
      languages: {
        en: new URL(`/en/work/${slug}`, siteUrl).toString(),
        vi: new URL(`/vi/work/${slug}`, siteUrl).toString(),
        "x-default": new URL(`/en/work/${slug}`, siteUrl).toString(),
      },
    },
    openGraph: {
      type: "article",
      url: canonical,
      title: project.title,
      description: project.summary,
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: `${project.title} | ${localeParam === "en" ? "Le Minh Long portfolio" : "Portfolio Lê Minh Long"}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [socialImage],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();

  const project = getProject(localeParam, slug);
  if (!project) notFound();

  const locale = localeParam;
  const content = siteContent[locale];
  const localizedProjects = projects[locale];
  const projectIndex = localizedProjects.findIndex((item) => item.slug === slug);
  const previousProject =
    localizedProjects[(projectIndex - 1 + localizedProjects.length) % localizedProjects.length];
  const nextProject = localizedProjects[(projectIndex + 1) % localizedProjects.length];
  const labels = {
    backToWork: content.utility.backToWork,
    category: locale === "en" ? "Category" : "Phân loại",
    role: content.projectPage.role,
    stack: content.projectPage.stack,
    status: content.projectPage.status,
    demoAccess: content.projectPage.demoAccess,
    problem: content.projectPage.problem,
    system: content.projectPage.system,
    keyDecisions: content.projectPage.keyDecisions,
    evidence: content.projectPage.evidence,
    visualEvidence: content.projectPage.visualEvidence,
    evidenceKinds: content.projectPage.evidenceKinds,
    limitations: content.projectPage.limitations,
    nextIteration: content.projectPage.nextIteration,
    previousProject: content.projectPage.previousProject,
    nextProject: content.projectPage.nextProject,
  };

  return (
    <CaseStudy
      locale={locale}
      project={project}
      previousProject={previousProject}
      nextProject={nextProject}
      labels={labels}
    />
  );
}
