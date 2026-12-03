import type { Metadata } from "next";
import MenuPage from "@/components/MenuPage";

export const metadata: Metadata = {
  title: "Speisekarte · Proper Pizza",
  description: "Proper Pizza Speisekarte. Wilmersdorfer Str. 159, Berlin-Charlottenburg.",
};

export default function Page() {
  return <MenuPage />;
}
