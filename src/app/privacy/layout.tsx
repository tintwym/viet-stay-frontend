import type { Metadata } from "next";

const title = "Privacy policy";
const description =
  "What An Việt collects when you inquire or sign in, how we use cookies and session data, and how to reach us with privacy questions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description, url: "/privacy", images: ["/images/hoi-an.jpg"] },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}