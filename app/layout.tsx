import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IntentOps Risk Desk",
  description: "Portfolio risk management for AI-native ad campaigns.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
