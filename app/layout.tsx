import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/lilygyels"),
  title: "Tandin Pema Gyalmo Portfolio",
  description:
    "Modern premium personal portfolio for a full stack developer specializing in React, Next.js, UI/UX, and blockchain experiences.",
  keywords: [
    "portfolio",
    "developer",
    "Next.js",
    "React",
    "Tailwind CSS",
    "frontend",
    "full stack",
  ],
  authors: [{ name: "Alex Morgan" }],
  openGraph: {
    title: "Alex Morgan | Full Stack Developer Portfolio",
    description:
      "Premium single-page portfolio showcasing projects, skills, services, and experience.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Morgan | Full Stack Developer Portfolio",
    description:
      "Full stack developer portfolio with polished motion, projects, and contact flow.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
