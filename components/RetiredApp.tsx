import type { Metadata } from "next";
import Link from "next/link";
import type { AppData } from "@/types/app";
import SiteFooter from "./SiteFooter";

export function retiredAppMetadata({ id, name }: AppData): Metadata {
  const title = `${name} has been retired`;
  const description = "Browse current GetSolutions apps or contact us for support.";
  const url = `https://getsolutions.app/apps/${id}`;
  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export default function RetiredApp({ app }: { app: AppData }) {
  return (
    <div className="flex min-h-[calc(100svh-73px)] flex-col">
      <main className="page-shell flex flex-1 flex-col items-start justify-center py-20">
        <p className="eyebrow">GetSolutions games</p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          {app.name} has been retired.
        </h1>
        <p className="mt-5 text-lg text-neutral-600">
          If you still have the game and need help,{" "}
          <Link className="whitespace-nowrap underline underline-offset-4" href="/contact">contact us</Link>.
        </p>
        <Link href="/#apps" className="button button-primary mt-8">
          Browse current apps <span aria-hidden="true">→</span>
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
