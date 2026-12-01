import type { Metadata } from "next";

const title = "AI trip planner";
const description =
  "Tell us your dates, budget, and interests — get a day-by-day Vietnam plan with matching tours and Da Nang stays.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/plan" },
  openGraph: { title, description, url: "/plan", images: ["/images/hoi-an.jpg"] },
};

export default function PlanLayout({ children }: { children: React.ReactNode }) {
  return children;
}
