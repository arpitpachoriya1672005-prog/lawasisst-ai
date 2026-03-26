import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { IdentitySessionProvider } from "@/components/layout/providers/SessionProvider";

const sansFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const displayFont = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JusticeMind AI — Professional Legal Intelligence",
  description:
    "Advanced AI-driven legal consultation tailored for the Indian legal framework. Access expert guidance and automated analysis with ease.",
  keywords: [
    "legal intelligence",
    "Indian judicial system",
    "automated law assistant",
    "case management AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${sansFont.variable} ${displayFont.variable} font-sans antialiased`}
      >
        <IdentitySessionProvider>{children}</IdentitySessionProvider>
      </body>
    </html>
  );
}
