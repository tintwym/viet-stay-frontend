import type { Metadata } from "next";

const title = "Guest Terms of Service";
const description =
  "How An Việt handles booking inquiries, guest accounts, and An Points — a calm guide for planning Vietnam stays and tours.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title, description, url: "/terms", images: ["/images/ha-long.jpg"] },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}