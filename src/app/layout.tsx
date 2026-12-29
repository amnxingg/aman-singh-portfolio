import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aman Singh — Computer Science & Engineering | AI/ML & Full-Stack Portfolio",
  description:
    "Portfolio of Aman Singh, BTech Computer Science and Engineering student at Lovely Professional University building AI/ML systems, full-stack web applications, and algorithmic tools in C++, Python, React, and FastAPI.",
  keywords: [
    "Aman Singh",
    "Software Engineer Portfolio",
    "AI ML Portfolio",
    "Full-Stack Developer",
    "BTech CSE",
    "Lovely Professional University",
    "Python",
    "C++",
    "PyTorch",
    "FastAPI",
    "React",
  ],
  authors: [{ name: "Aman Singh", url: "https://github.com/amnxingg" }],
  creator: "Aman Singh",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Aman Singh — AI/ML & Full-Stack Engineering Portfolio",
    description:
      "Explore projects by Aman Singh: OCT AI Diagnosis Platform (ResNet-50, Grad-CAM, FastAPI), Secure Authenticator (2FA TOTP), and C++ Pathfinding Visualization.",
    siteName: "Aman Singh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aman Singh — AI/ML & Full-Stack Engineering Portfolio",
    description:
      "BTech CSE student building AI-powered applications, secure authentication backends, and algorithm visualizers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-[#0B0C0B] text-[#F3F2EC] antialiased selection:bg-[#B8F228]/20 selection:text-[#F3F2EC]">
        {children}
      </body>
    </html>
  );
}
