import { ArrowDown, ArrowUpRight, FilePdf } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { HeroEntrance } from "./hero-entrance";

type HeroProps = {
  locale: "en" | "vi";
  eyebrow: string;
  title: string;
  summary: string;
  viewWork: string;
  contact: string;
  cvLabel: string;
  cvHref: string;
  marker: string;
};

export function Hero({
  locale,
  eyebrow,
  title,
  summary,
  viewWork,
  contact,
  cvLabel,
  cvHref,
  marker,
}: HeroProps) {
  return (
    <section className="page-container hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="hero-title" className="hero-title">
          {title}
        </h1>
        <p className="hero-summary">{summary}</p>
        <div className="hero-actions">
          <Link className="button button-primary" href={`/${locale}#work`}>
            {viewWork}
            <ArrowDown aria-hidden size={16} />
          </Link>
          <Link className="button" href={`/${locale}#contact`}>
            {contact}
            <ArrowUpRight aria-hidden size={16} />
          </Link>
        </div>
        <a className="hero-cv-link" href={cvHref} download>
          <FilePdf aria-hidden size={17} />
          {cvLabel}
        </a>
      </div>

      <HeroEntrance>
        <div className="hero-visual" aria-label={marker}>
          <Image
            className="hero-visual__texture"
            src="/images/editorial/calibration-surface.png"
            alt=""
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
          <div className="hero-shot hero-shot--primary">
            <Image
              src="/images/projects/ai-content-generator.png"
              alt={locale === "en" ? "AI Content Generator product interface" : "Giao diện sản phẩm AI Content Generator"}
              fill
              sizes="(max-width: 1024px) 75vw, 40vw"
            />
          </div>
          <div className="hero-shot hero-shot--secondary">
            <Image
              src="/images/projects/gesture-driven-experience.png"
              alt={locale === "en" ? "Gesture-driven 3D experience" : "Trải nghiệm 3D điều khiển bằng cử chỉ"}
              fill
              sizes="(max-width: 1024px) 58vw, 27vw"
            />
          </div>
          <span className="hero-marker">{marker}</span>
        </div>
      </HeroEntrance>
    </section>
  );
}
