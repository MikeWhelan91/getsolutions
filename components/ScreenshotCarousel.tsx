"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { AppData } from "@/types/app";

interface ScreenshotCarouselProps {
  appName: string;
  screenshots: string[];
  details?: AppData["screenshotDetails"];
  layout?: AppData["screenshotLayout"];
}

export default function ScreenshotCarousel({ appName, screenshots, details, layout }: ScreenshotCarouselProps) {
  const landscape = layout === "landscape";
  const dimensions = landscape
    ? { width: 2868, height: 1320, sizes: "(max-width: 760px) calc(100vw - 32px), (max-width: 1360px) calc(50vw - 33px), 647px" }
    : { width: 310, height: 671, sizes: "(max-width: 760px) 78vw, 310px" };
  const railRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(landscape ? 2 : 4);
  const pageCount = Math.ceil(screenshots.length / perPage);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || screenshots.length < 2) return;

    // Measure the actual card spacing, including gaps and responsive minimum widths.
    let pageWidth = 0;
    let lastPage = 0;
    const updatePage = () => {
      if (!pageWidth) return;
      const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1;
      const nearest = Math.round(rail.scrollLeft / pageWidth);
      setPage(atEnd ? lastPage : Math.max(0, Math.min(lastPage, nearest)));
    };
    const observer = new ResizeObserver(() => {
      const first = rail.children[0].getBoundingClientRect();
      const stride = rail.children[1].getBoundingClientRect().left - first.left;
      if (!stride) return;
      const count = 1 + Math.floor((rail.clientWidth - first.width) / stride);
      pageWidth = count * stride;
      lastPage = Math.ceil(screenshots.length / count) - 1;
      setPerPage(count);
      updatePage();
    });
    observer.observe(rail);
    rail.addEventListener("scroll", updatePage);
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", updatePage);
    };
  }, [screenshots.length]);

  const goToPage = (nextPage: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const target = rail.children[nextPage * perPage];
    const left = target.getBoundingClientRect().left - rail.children[0].getBoundingClientRect().left;
    rail.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <div className="screenshot-carousel">
      <div ref={railRef} className={`screenshot-rail${landscape ? " screenshot-rail-landscape" : ""}`} aria-label={`${appName} screenshots`}>
        {screenshots.map((src, index) => <figure className="screenshot-card" key={src}>
          <Image src={src} alt={details?.[src]?.alt ?? `${appName} app screenshot ${index + 1}`} {...dimensions}/>
          {details?.[src]?.caption && <figcaption>{details[src].caption}</figcaption>}
        </figure>)}
      </div>
      {pageCount > 1 && <>
        <button type="button" className="screenshot-carousel-button screenshot-carousel-previous" onClick={() => goToPage(Math.max(0, page - 1))} disabled={page === 0} aria-label="Show previous screenshots">←</button>
        <button type="button" className="screenshot-carousel-button screenshot-carousel-next" onClick={() => goToPage(Math.min(pageCount - 1, page + 1))} disabled={page === pageCount - 1} aria-label="Show more screenshots">→</button>
        <div className="screenshot-carousel-dots" aria-label={`Screenshot page ${page + 1} of ${pageCount}`}>
          {Array.from({ length: pageCount }, (_, index) => <button type="button" key={index} onClick={() => goToPage(index)} className={`screenshot-carousel-dot ${page === index ? "is-active" : ""}`} aria-label={`Show screenshots ${index * perPage + 1} to ${Math.min((index + 1) * perPage, screenshots.length)}`} aria-current={page === index ? "true" : undefined}/>) }
        </div>
      </>}
    </div>
  );
}
