import type { Metadata } from "next";

const title = "Stays in Da Nang";
const description =
  "Apartments, houses, and rooms across Da Nang — filter by dates, guests, and neighborhood, or browse the map. Free inquiry, no payment.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/homestays" },
  openGraph: {
    title,
    description,
    url: "/homestays",
    images: ["/images/stays/da-nang-hero.jpg"],
  },
};

export default function HomestaysLayout({ children }: { children: React.ReactNode }) {
  return children;
}
