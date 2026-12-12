import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Kontakt · Proper Pizza",
  description:
    "Kontaktiere Proper Pizza in der Wilmersdorfer Straße 159, Berlin-Charlottenburg.",
};

export default function Page() {
  return <ContactPage />;
}
