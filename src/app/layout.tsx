import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LampThemeProvider } from "@/context/LampThemeContext";
import { CursorProvider } from "@/context/CursorContext";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Youssef Abdelbadea — Full-Stack & Creative 3D Web Developer",
  description:
    "Interactive developer portfolio of Youssef Abdelbadea — Full-Stack Web Developer, React & Next.js Specialist, and Creative 3D Web Enthusiast based in Alexandria, Egypt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full selection:bg-cyan-500/30 selection:text-cyan-950 dark:selection:text-cyan-100">
        <LampThemeProvider>
          <CursorProvider>{children}</CursorProvider>
        </LampThemeProvider>
      </body>
    </html>
  );
}
