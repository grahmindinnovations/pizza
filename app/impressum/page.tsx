import type { Metadata } from "next";
import ImpressumPage from "@/components/ImpressumPage";

export const metadata: Metadata = {
  title: "Impressum · Proper Pizza",
  description: "Impressum und rechtliche Angaben zu Proper Pizza Berlin.",
};

export default function Page() {
  return <ImpressumPage />;
}
