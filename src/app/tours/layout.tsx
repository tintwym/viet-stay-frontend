import type { Metadata } from "next";

const title = "Vietnam tours";
const description =
  "Guided routes across Vietnam — Ha Long & Sapa, Hoi An & Hue, the Mekong Delta — with clear day-by-day plans.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tours" },
  openGraph: { title, description, url: "/tours", images: ["/images/sapa.jpg"] },
};

export default function ToursLayout({ children }: { children: React.ReactNode }) {
  return children;
}
