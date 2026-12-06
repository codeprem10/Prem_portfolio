import type { Metadata, Viewport } from "next";
import "./globals.css";

const url = "https://prem-portfolio-phi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: "Prem Gore | Security researcher and web developer",
  description:
    "Prem Gore is a cybersecurity researcher at Consistent System in Pune, working on AI/LLM security and web VAPT. Former full-stack developer, available for website redesign, development and hosting.",
  keywords: ["Prem Gore", "cybersecurity", "VAPT", "LLM security", "web developer", "Pune", "freelance web developer"],
  openGraph: {
    title: "Prem Gore | Security researcher and web developer",
    description: "I used to build web apps. Now I break them, so they ship safer.",
    url,
    siteName: "Prem Gore",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
