import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import { Capabilities } from "@/components/capabilities";
import { CareerTimeline } from "@/components/career-timeline";
import { ContactPanel } from "@/components/contact-panel";
import { Experiments } from "@/components/experiments";
import { Hero } from "@/components/hero";
import { ProjectList } from "@/components/project-list";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import {
  capabilities,
  experiences,
  experiments,
  isLocale,
  profile,
  projects,
  siteContent,
} from "@/content/site-content";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam;
  const content = siteContent[locale];
  const featuredProjects = projects[locale].filter((project) => project.featured);
  const cvHref = `/cv/le-minh-long-cv-${locale}.pdf`;

  return (
    <main id="main-content">
      <Hero
        locale={locale}
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        summary={content.hero.description}
        viewWork={content.hero.primaryCta}
        contact={content.hero.secondaryCta}
        cvLabel={content.hero.cvCta}
        cvHref={cvHref}
        marker={content.hero.visualAlt}
      />

      <section id="work" className="section">
        <div className="page-container">
          <SectionHeader
            index="01"
            title={content.work.title}
            intro={content.work.introduction}
          />
          <ProjectList
            locale={locale}
            projects={featuredProjects}
            viewWorkLabel={content.work.viewCaseStudy}
          />
        </div>
      </section>

      <section id="capabilities" className="section">
        <div className="page-container">
          <SectionHeader
            index="02"
            title={content.capabilities.title}
            intro={content.capabilities.introduction}
          />
          <Capabilities items={capabilities[locale]} />
        </div>
      </section>

      <section id="journey" className="section">
        <div className="page-container">
          <SectionHeader
            index="03"
            title={content.journey.title}
            intro={content.journey.introduction}
          />
          <CareerTimeline items={experiences[locale]} />
        </div>
      </section>

      <section id="about" className="section">
        <div className="page-container about-layout">
          <Reveal>
            <p className="section-index">04 / {content.about.eyebrow}</p>
            <h2 className="about-statement">{content.about.title}</h2>
          </Reveal>
          <Reveal className="about-copy">
            {content.about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <SectionHeader
            index="05"
            title={content.experiments.title}
            intro={content.experiments.introduction}
          />
          <Experiments
            items={experiments[locale].map((item) => ({
              title: item.title,
              description: item.summary,
              href: item.links[0]?.href,
            }))}
            linkLabel={content.experiments.viewExperiment}
          />
        </div>
      </section>

      <section id="contact" className="section">
        <div className="page-container">
          <ContactPanel
            title={content.contact.title}
            copy={content.contact.body}
            emailLabel={content.contact.emailLabel}
            email={profile.email}
            linkedinLabel={content.contact.linkedinLabel}
            linkedin={profile.linkedin}
            githubLabel={content.contact.githubLabel}
            github={profile.github}
            cvLabel={content.contact.cvLabel}
            cvHref={cvHref}
          />
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight aria-hidden size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}
