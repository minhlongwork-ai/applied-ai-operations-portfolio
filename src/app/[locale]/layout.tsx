import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isLocale, locales, profile, siteContent } from "@/content/site-content";
import { getSiteUrl } from "@/lib/site-url";
import { geistMono, geistSans } from "../fonts";
import "../globals.css";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const content = siteContent[locale];
  const siteUrl = getSiteUrl();
  const canonical = new URL(`/${locale}`, siteUrl).toString();
  const socialImage = new URL(`/images/social/open-graph-${locale}.jpg`, siteUrl).toString();
  const socialImageAlt =
    locale === "en"
      ? "Le Minh Long portfolio social card with selected product screenshots"
      : "Thẻ chia sẻ portfolio Lê Minh Long với ảnh chụp các sản phẩm tiêu biểu";

  return {
    metadataBase: siteUrl,
    title: {
      default: content.metadata.title,
      template: `%s | ${profile.name}`,
    },
    description: content.metadata.description,
    authors: [{ name: profile.name }],
    creator: profile.name,
    alternates: {
      canonical,
      languages: {
        en: new URL("/en", siteUrl).toString(),
        vi: new URL("/vi", siteUrl).toString(),
        "x-default": new URL("/en", siteUrl).toString(),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "vi_VN",
      alternateLocale: locale === "en" ? ["vi_VN"] : ["en_US"],
      url: canonical,
      siteName: profile.name,
      title: content.metadata.title,
      description: content.metadata.description,
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: socialImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metadata.title,
      description: content.metadata.description,
      images: [socialImage],
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam;
  const content = siteContent[locale];
  const navigation = Object.fromEntries(content.nav.map((item) => [item.href, item.label]));
  const siteUrl = getSiteUrl();
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: new URL(`/${locale}`, siteUrl).toString(),
    email: `mailto:${profile.email}`,
    jobTitle: profile.role[locale],
    sameAs: [profile.linkedin, profile.github],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Hanoi University of Science and Technology",
    },
    knowsAbout: ["Applied AI", "Operations", "Product Engineering", "Automation"],
  };

  const labels = {
    work: navigation["#work"],
    capabilities: navigation["#capabilities"],
    journey: navigation["#journey"],
    about: navigation["#about"],
    contact: navigation["#contact"],
    openMenu: content.utility.menu,
    closeMenu: content.utility.closeMenu,
    switchLanguage: content.utility.switchLanguage,
    lightTheme: content.utility.lightTheme,
    darkTheme: content.utility.darkTheme,
    home: locale === "en" ? "home" : "trang chủ",
    primaryNavigation: locale === "en" ? "Primary navigation" : "Điều hướng chính",
    mobileNavigation: locale === "en" ? "Mobile navigation" : "Điều hướng di động",
  };

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <script src="/theme-init.js" async />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <MotionProvider>
          <a className="skip-link" href="#main-content">
            {content.utility.skipToContent}
          </a>
          <div className="site-shell">
            <SiteHeader locale={locale} labels={labels} />
            {children}
            <SiteFooter copyright={content.footer.rights} note={content.footer.statement} />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
