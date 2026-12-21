import Image from "next/image";
import type { AppData } from "@/types/app";

interface PreviewStackProps {
  app: AppData;
  placement: "catalog" | "product";
}

export default function PreviewStack({ app, placement }: PreviewStackProps) {
  const catalog = placement === "catalog";
  const sources = app.screenshots.length ? app.screenshots : [app.icon];
  if (!catalog && !app.screenshots.length && !app.previewPosters?.length) return null;

  const stack = catalog ? "catalog-screen-stack" : `product-preview${app.isWebsite ? " product-preview-web" : ""}`;
  const screen = catalog ? "catalog-screen" : "product-preview-screen";
  const screenClass = (index: number) => `${screen} ${screen}-${index + 1}`;
  const dimensions = catalog
    ? { width: 310, height: 671, sizes: "(max-width: 430px) 132px, (max-width: 760px) 150px, 170px" }
    : { width: 250, height: 541, sizes: "(max-width: 760px) 140px, (max-width: 1000px) 175px, 190px" };

  return (
    <div className={stack} aria-label={catalog ? undefined : `${app.name} preview`}>
      {app.previewPosters?.length ? app.previewPosters.slice(0, 3).map((poster, index) => (
        <div className={`${screenClass(index)} preview-poster`} key={poster.src}>
          <Image src={poster.src} alt={poster.alt} fill priority={!catalog && index === 0}
            style={{ objectFit: "cover", objectPosition: poster.position }}
            sizes="(max-width: 760px) 580px, 732px"/>
          <span className="preview-poster-title" aria-hidden="true">
            {poster.title}<span>{poster.accent}</span>
          </span>
        </div>
      )) : sources.slice(0, 3).map((src, index) => (
        <Image key={src} src={src} className={screenClass(index)} {...dimensions} priority={!catalog && index === 0}
          alt={catalog ? app.screenshotDetails?.[src]?.alt ?? `${app.name} app preview ${index + 1}` : ""}/>
      ))}
    </div>
  );
}
