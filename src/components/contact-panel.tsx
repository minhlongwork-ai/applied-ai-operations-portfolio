import { ArrowUpRight, EnvelopeSimple, FilePdf } from "@phosphor-icons/react/dist/ssr";

type ContactPanelProps = {
  title: string;
  copy: string;
  emailLabel: string;
  email: string;
  linkedinLabel: string;
  linkedin: string;
  githubLabel: string;
  github: string;
  cvLabel: string;
  cvHref: string;
};

export function ContactPanel({
  title,
  copy,
  emailLabel,
  email,
  linkedinLabel,
  linkedin,
  githubLabel,
  github,
  cvLabel,
  cvHref,
}: ContactPanelProps) {
  const links = [
    {
      label: emailLabel,
      href: `mailto:${email}`,
      icon: <EnvelopeSimple aria-hidden size={17} />,
      download: false,
      external: false,
    },
    {
      label: linkedinLabel,
      href: linkedin,
      icon: <ArrowUpRight aria-hidden size={17} />,
      download: false,
      external: true,
    },
    {
      label: githubLabel,
      href: github,
      icon: <ArrowUpRight aria-hidden size={17} />,
      download: false,
      external: true,
    },
    {
      label: cvLabel,
      href: cvHref,
      icon: <FilePdf aria-hidden size={17} />,
      download: true,
      external: false,
    },
  ];

  return (
    <div className="contact-panel">
      <div>
        <h2 className="contact-title">{title}</h2>
        <p className="contact-copy">{copy}</p>
      </div>
      <div className="contact-links">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
            download={link.download || undefined}
          >
            {link.label}
            {link.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
