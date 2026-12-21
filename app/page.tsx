import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { apps, AppData } from "@/types/app";

function platforms(app: AppData) {
  if (app.platformLabel) return app.platformLabel;
  const available = app.platforms ?? [app.appStoreUrl && "iOS", app.playStoreUrl && "Android", app.isWebsite && "Web"].filter(Boolean);
  const label = available.join(" · ");
  return app.isComingSoon ? `${label ? `${label} · ` : ""}Coming soon` : label || "Coming soon";
}

export default function Home() {
  const priorityApps = [apps["kinu-tumble"], apps["critter-scale"], apps.linecheck, apps["smart-resume"], apps.getpdf];
  const allApps = [...priorityApps, ...Object.values(apps).filter((app) => !app.isArchived && !priorityApps.some((priority) => priority.id === app.id))];
  const featured = [apps["kinu-tumble"], apps["critter-scale"], apps.linecheck];
  return <main>
    <section className="home-hero page-shell">
      <div className="hero-copy">
        <h1>Small apps.<br/><span>Big jobs.</span></h1>
        <p className="hero-intro">Apps and games for iPhone, Android, and the web: PDF editing, scanning, resumes, dating help, test tracking, Critter Scale, and Kinu Tumble.</p>
        <div className="hero-actions"><a href="#apps" className="button button-primary">Explore the apps <span aria-hidden="true">↓</span></a><span>Available on iOS, Android &amp; web</span></div>
      </div>
      <div className="featured-stage" aria-label="Featured apps">
        <div className="stage-label"><span>Featured releases</span></div>
        {featured.map((app, index) => <Link href={`/apps/${app.id}`} className={`featured-app featured-app-${index + 1}`} key={app.id}>
          <Image src={app.icon} alt={`${app.name} icon`} width={160} height={160} priority/>
          <div><strong>{app.name}</strong><span>{platforms(app)}</span></div>
        </Link>)}
      </div>
    </section>

    <section id="apps" className="catalog-section"><div className="page-shell">
      <div className="section-heading catalog-heading"><div><p className="eyebrow">The collection</p><h2>All GetSolutions apps.</h2></div><p>{allApps.length} apps for mobile and web</p></div>
      <div className="app-catalog">{allApps.map((app, index) => <Link href={`/apps/${app.id}`} className={`catalog-card catalog-card-${index % 4}`} key={app.id}>
        <div className="catalog-visual">
          {app.landscapePreview ? (
            <Image src={app.screenshots[0]} alt={app.screenshotDetails?.[app.screenshots[0]]?.alt ?? app.name}
              fill sizes="(max-width: 900px) 100vw, 580px" className="object-cover"/>
          ) : <div className="catalog-screen-stack">
            {(app.screenshots.length ? app.screenshots.slice(0, 3) : [app.icon]).map((screenshot, screenshotIndex) =>
              <Image className={`catalog-screen catalog-screen-${screenshotIndex + 1}`} src={screenshot} alt={app.screenshotDetails?.[screenshot]?.alt ?? `${app.name} app preview ${screenshotIndex + 1}`} width={310} height={671} sizes="(max-width: 430px) 132px, (max-width: 760px) 150px, 170px" key={screenshot}/>
            )}
          </div>}
          <Image className="catalog-icon" src={app.icon} alt="" width={72} height={72}/>
        </div>
        <div className="catalog-copy"><p>{app.category} · {platforms(app)}</p><h3>{app.name}</h3><span>{app.tagline}</span></div>
        <span className="catalog-arrow" aria-hidden="true">View app ↗</span>
      </Link>)}</div>
    </div></section>

    <SiteFooter/>
  </main>;
}
