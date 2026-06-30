import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ciann Renel Cazar — Digital Portfolio",
    template: "%s | Ciann Renel Cazar",
  },
  description:
    "Digital portfolio of Ciann Renel Cazar featuring UI/UX design, graphic design, game development, and web development works.",
  openGraph: {
    title: "Ciann Renel Cazar — Digital Portfolio",
    description:
      "Digital portfolio of Ciann Renel Cazar featuring UI/UX design, graphic design, game development, and web development works.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ciann Renel Cazar — Digital Portfolio",
    description:
      "Digital portfolio of Ciann Renel Cazar featuring UI/UX design, graphic design, game development, and web development works.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Inline script runs before first paint to apply saved theme and prevent flash */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark')}catch(e){}` }} />
      </head>
      <body className="bg-portfolio-background text-portfolio-text antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
