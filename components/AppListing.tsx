import { AppData } from "@/types/app";
import Link from "next/link";
import Image from "next/image";
import AppStructuredData from "./AppStructuredData";
import AppFaqStructuredData from "./AppFaqStructuredData";
import AppBreadcrumbStructuredData from "./AppBreadcrumbStructuredData";
import ScreenshotCarousel from "./ScreenshotCarousel";
import SiteFooter from "./SiteFooter";

interface AppListingProps { app: AppData; relatedApps?: AppData[] }

function platformLabel(app: AppData) {
  if (app.platformLabel) return app.platformLabel;
  const available = app.platforms?.map((platform) => platform === "iOS" ? "iPhone & iPad" : platform)
    ?? [app.appStoreUrl && "iPhone & iPad", app.playStoreUrl && "Android", app.isWebsite && "Web"].filter(Boolean);
  const label = available.join(" · ");
  return app.isComingSoon ? `Coming soon${label ? ` for ${label}` : ""}` : label || "In development";
}

/** Apple campaign token (`ct`): App Store Connect reports installs by it, so each page's buttons can be told apart. */
function trackedAppStoreUrl(app: AppData, placement: "top" | "bottom") {
  if (!app.appStoreUrl) return undefined;
  return `${app.appStoreUrl}${app.appStoreUrl.includes("?") ? "&" : "?"}ct=${encodeURIComponent(`gs-${app.id}-${placement}`)}`;
}

/** Play install referrer (UTM tags): Play Console reports installs by campaign, matching the App Store `ct` tokens. */
function trackedPlayStoreUrl(app: AppData, placement: "top" | "bottom") {
  if (!app.playStoreUrl) return undefined;
  const referrer = `utm_source=getsolutions.app&utm_medium=website&utm_campaign=gs-${app.id}-${placement}`;
  return `${app.playStoreUrl}&referrer=${encodeURIComponent(referrer)}`;
}

function StoreLinks({ app, placement, light = false }: { app: AppData; placement: "top" | "bottom"; light?: boolean }) {
  if (app.isWebsite) return (
    <a href={app.websiteUrl} target="_blank" rel="noopener noreferrer" className={light ? "button button-light" : "button button-primary"}>
      Open web app <span aria-hidden="true">↗</span>
    </a>
  );
  if (!app.appStoreUrl && !app.playStoreUrl) return <span className="button button-muted">Coming soon</span>;
  return <div className="flex flex-wrap items-center gap-3">
    {app.appStoreUrl && <a href={trackedAppStoreUrl(app, placement)} target="_blank" rel="noopener noreferrer" aria-label={`Download ${app.name} on the App Store`} className="store-badge"><Image src="/badges/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg" alt="Download on the App Store" width={180} height={54} /></a>}
    {app.playStoreUrl && <a href={trackedPlayStoreUrl(app, placement)} target="_blank" rel="noopener noreferrer" aria-label={`Get ${app.name} on Google Play`} className="store-badge"><Image src="/badges/GetItOnGooglePlay_Badge_Web_color_English.png" alt="Get it on Google Play" width={180} height={54} /></a>}
    {app.websiteUrl && <a href={app.websiteUrl} target="_blank" rel="noopener" className={light ? "button button-light" : "button button-outline"}>Visit {new URL(app.websiteUrl).hostname} <span aria-hidden="true">↗</span></a>}
  </div>;
}

export default function AppListing({ app, relatedApps = [] }: AppListingProps) {
  // Store-dependent facts are left out rather than shown as "See App Store".
  const info = [["Updated", app.updatedOn], ["Version", app.version], ["Size", app.size], ["Category", app.category], ["Platform", platformLabel(app)]]
    .filter(([, value]) => value && !/^(See |Varies)/.test(value));
  const stores = [app.appStoreUrl && "the App Store", app.playStoreUrl && "Google Play"].filter(Boolean).join(" and ");
  return <main className="product-page">
    <AppStructuredData app={app}/><AppFaqStructuredData app={app}/><AppBreadcrumbStructuredData app={app}/>

    <section className="product-intro page-shell">
      <Link href="/#apps" className="back-link"><span aria-hidden="true">←</span> All apps</Link>
      <div className="product-hero-grid">
        <div className="product-heading">
          <Image src={app.icon} alt={`${app.name} icon`} width={156} height={156} className="product-icon" priority/>
          <div className="product-copy">
            <p className="eyebrow">{app.category} <span>·</span> {platformLabel(app)}</p>
            <h1>{app.name}</h1>
            <p className="product-tagline">{app.tagline}</p>
            <p className="product-description">{app.description}</p>
            <StoreLinks app={app} placement="top"/>
          </div>
        </div>
        {app.landscapePreview ? (
          <Image src={app.screenshots[0]} alt={app.screenshotDetails?.[app.screenshots[0]]?.alt ?? app.name}
            width={1920} height={1080} priority sizes="(max-width: 1000px) 100vw, 470px"
            className="w-full rounded-2xl shadow-xl max-[760px]:mt-8"/>
        ) : app.screenshots.length > 0 && <div className={`product-preview ${app.isWebsite ? "product-preview-web" : ""}`} aria-label={`${app.name} preview`}>
          {app.screenshots.slice(0, 3).map((src, index) => <Image src={src} alt="" width={250} height={541} sizes="(max-width: 760px) 140px, (max-width: 1000px) 175px, 190px" className={`product-preview-screen product-preview-screen-${index + 1}`} priority={index === 0} key={src}/>)}
        </div>}
      </div>
    </section>

    {!app.isWebsite && !app.landscapePreview && app.screenshots.length > 0 && <section className="screenshot-section">
      <div className="page-shell">
        <div className="section-heading"><div><p className="eyebrow">Screenshots</p><h2>{app.name} on {app.screenshotPlatform ?? (app.playStoreUrl && !app.appStoreUrl ? "Android" : app.playStoreUrl ? "iPhone and Android" : "iPhone")}.</h2></div></div>
        <ScreenshotCarousel appName={app.name} screenshots={app.screenshots} details={app.screenshotDetails}/>
      </div>
    </section>}

    <section className="detail-section page-shell">
      <div className="detail-layout">
        <article className="about-app">
          <p className="eyebrow">About</p><h2>About {app.name}.</h2>
          <p className="long-description">{app.longDescription}</p>
          {app.learnMoreLinks && <nav className="app-learn-more" aria-label={`Explore ${app.name}`}>
            {app.learnMoreLinks.map(link => <a href={link.href} key={link.href}><strong>{link.title} <span aria-hidden="true">↗</span></strong><span>{link.description}</span></a>)}
          </nav>}
          <div className="feature-grid">
            {app.features.map((feature, index) => <div className="feature-item" key={feature}><span>{String(index + 1).padStart(2, "0")}</span><p>{feature}</p></div>)}
          </div>
        </article>
        <aside className="app-facts">
          <h3>Information</h3><dl>{info.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          {app.safetyHighlights && <div className="privacy-note"><strong>Safety & privacy</strong>{app.safetyHighlights.map(item => <p key={item.label}><span>✓</span>{item.label}</p>)}</div>}
        </aside>
      </div>
      {app.faqs && <div className="faq-block faq-wide"><div className="faq-heading"><p className="eyebrow">FAQ</p><h2>{app.name} questions.</h2></div>
        <div className="faq-list">{app.faqs.slice(0, 6).map(faq => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
      </div>}
    </section>

    {relatedApps.length > 0 && <section className="related-section"><div className="page-shell"><div className="section-heading"><div><p className="eyebrow">Also by GetSolutions</p><h2>More apps.</h2></div></div>
      <div className="related-grid">{relatedApps.map(item => <Link href={`/apps/${item.id}`} className="related-card" key={item.id}><Image src={item.icon} alt="" width={72} height={72}/><div><h3>{item.name}</h3><p>{item.tagline}</p></div><span aria-hidden="true">↗</span></Link>)}</div>
    </div></section>}

    <section className="download-callout page-shell"><div><p className="eyebrow">{app.isWebsite ? "Web app" : stores ? "Download" : "Coming soon"}</p><h2>{app.isWebsite ? `Open ${app.name}.` : stores ? `Get ${app.name}.` : `${app.name} is coming soon.`}</h2><p>{app.isWebsite ? "Runs in any modern browser with nothing to install." : stores ? `${app.name} is available on ${stores}.` : `${app.name} is coming soon to the App Store.`}</p></div><StoreLinks app={app} placement="bottom" light/></section>
    <SiteFooter/>
  </main>;
}
