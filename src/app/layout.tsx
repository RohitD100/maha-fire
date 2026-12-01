import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maha Fire & Safety Solutions | Fire Protection Experts",
  description:
    "Maha Fire & Safety Solutions provides fire hydrant systems, fire sprinkler systems, fire alarms, fire suppression, PAVA and industrial safety solutions in Maharashtra.",
  keywords: [
    "Fire Safety",
    "Fire Hydrant Systems",
    "Fire Sprinkler",
    "Fire Alarm Systems",
    "Industrial Safety",
    "Maha Fire",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}