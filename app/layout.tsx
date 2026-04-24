import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talya Roofing — We Build Shields",
  description:
    "Premium residential and commercial roofing. Uncompromising craftsmanship, unbreakable materials. Lifetime workmanship warranty.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
