import RetiredApp, { retiredAppMetadata } from "@/components/RetiredApp";
import { apps } from "@/types/app";

const app = apps["critter-scale"];
export const metadata = retiredAppMetadata(app);

export default function CritterScalePage() {
  return <RetiredApp app={app} />;
}
