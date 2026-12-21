import type { Metadata } from "next";
import AppListing from "@/components/AppListing";
import { apps } from "@/types/app";

const app = apps["bonkers-run"];
const title = "Bonkers Run – 3D Horde Survival Game";
const description = "Dodge monsters and evolve 34 weapons across six maps in Bonkers Run. Play offline on iPhone and iPad. Coming soon to Android with Google Play Games.";
const url = "https://getsolutions.app/apps/bonkers-run";
const preview = app.screenshots[0];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  itunes: { appId: "6821134393" },
  openGraph: {
    title, description, url, type: "website",
    images: [{ url: preview, width: 1920, height: 1080, alt: app.screenshotDetails?.[preview]?.alt }]
  },
  twitter: { card: "summary_large_image", title, description, images: [preview] }
};

export default function BonkersRunPage() {
  return <AppListing app={app} relatedApps={[apps["kinu-tumble"], apps["critter-scale"]]} />;
}
