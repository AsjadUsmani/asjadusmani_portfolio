import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "./globals.css";

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

export const metadata: Metadata = {
  title: "Asjad Usmani — Software Engineer",
  description:
    "Software engineer in Mumbai building React interfaces and full-stack products. Explore Synapse, NDEX, Stitch & Style and my technical background.",
  ...(siteUrl && {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      images: [
        { url: "/social.jpg", width: 1200, height: 630, alt: "Asjad Usmani, Software Engineer" },
      ],
    },
    twitter: { card: "summary_large_image", images: ["/social.jpg"] },
  }),
  authors: [{ name: "Asjad Usmani" }],
  icons: { icon: "/au.svg" },
};

const setTheme = `
  try {
    const saved = localStorage.getItem('au-theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
  } catch {}
`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
