import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VivaHost — AI Guest Operations Manager",
  description: "Atiende huéspedes 24/7, automatiza operaciones y protege tu reputación.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}