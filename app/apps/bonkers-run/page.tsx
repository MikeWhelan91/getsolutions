import type { Metadata } from "next";
import AppListing from "@/components/AppListing";
import { apps } from "@/types/app";

const app = apps["bonkers-run"];
const title = "Bonkers Run – 3D Horde Survival Game";
const description = "Dodge monsters and evolve 34 weapons across six maps in Bonkers Run. Play offline on iPhone and iPad. Coming soon to Android with Google Play Games.";
const url = "https://getsolutions.app/apps/bonkers-run";
const preview = app.previewPosters![0];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  itunes: { appId: "6821134393" },
  keywords: ["Bonkers Run", "3D horde survival", "offline roguelike", "weapon evolutions", "iPhone survival game"],
  openGraph: {
    title, description, url, type: "website",
    images: [{ url: preview.src, width: 1920, height: 1080, alt: preview.alt }]
  },
  twitter: { card: "summary_large_image", title, description, images: [preview.src] }
};

export default function BonkersRunPage() {
  const relatedApps = [apps["kinu-tumble"], apps["critter-scale"], apps.linecheck, apps["smart-resume"]];
  return <AppListing app={app} relatedApps={relatedApps} />;
}
