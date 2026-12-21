import RetiredApp, { retiredAppMetadata } from "@/components/RetiredApp";
import { apps } from "@/types/app";

const app = apps["kinu-tumble"];
export const metadata = retiredAppMetadata(app);

export default function KinuTumblePage() {
  return <RetiredApp app={app} />;
}
