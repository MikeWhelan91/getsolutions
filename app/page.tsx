import Image from "next/image";
import Link from "next/link";
import PreviewStack from "@/components/PreviewStack";
import SiteFooter from "@/components/SiteFooter";
import { activeApps, apps, type AppData } from "@/types/app";

function platforms(app: AppData) {
  if (app.platformLabel) return app.platformLabel;
  const available = app.platforms ?? [app.appStoreUrl && "iOS", app.playStoreUrl && "Android", app.isWebsite && "Web"].filter(Boolean);
  const label = available.join(" · ");
  return app.isComingSoon ? `${label ? `${label} · ` : ""}Coming soon` : label || "Coming soon";
}

export default function Home() {
  const priority = [apps["bonkers-run"], apps.getpdf, apps.linecheck];
  const allApps = [...new Set([...priority, ...activeApps])].filter(app => !app.isArchived);
  const featured = allApps.slice(0, 3);
  return <main>
    <section className="home-hero page-shell">
      <div className="hero-copy">
        <h1>Small apps.<br/><span>Big jobs.</span></h1>
        <p className="hero-intro">Edit PDFs with GetPDF, write a resume with Smart Resume or track test results with LineCheck. Take a break with Bonkers Run.</p>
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
          <PreviewStack app={app} placement="catalog"/>
          <Image className="catalog-icon" src={app.icon} alt="" width={72} height={72}/>
        </div>
        <div className="catalog-copy"><p>{app.category} · {platforms(app)}</p><h3>{app.name}</h3><span>{app.tagline}</span></div>
        <span className="catalog-arrow" aria-hidden="true">View app ↗</span>
      </Link>)}</div>
    </div></section>

    <SiteFooter/>
  </main>;
}
