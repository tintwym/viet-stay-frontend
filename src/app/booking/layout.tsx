import type { Metadata } from "next";

const title = "Booking Inquiry";
const description =
  "Send a free inquiry for a Vietnam tour or a Da Nang stay. No payment online — we confirm availability within one business day.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/booking" },
  openGraph: { title, description, url: "/booking", images: ["/images/stays/da-nang-hero.jpg"] },
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
