import type { Metadata } from "next";
import { Figtree, Geist, Geist_Mono } from "next/font/google";
import { prisma } from "@/lib/prisma";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
});

export async function generateMetadata(): Promise<Metadata> {
  const [settings, profile] = await Promise.all([
    prisma.siteSettings.findFirst(),
    prisma.profile.findFirst(),
  ]);

  const siteName = settings?.siteName || profile?.fullName || "My Portfolio";

  const description =
    settings?.siteDescription ||
    profile?.headline ||
    profile?.bio ||
    "Personal portfolio website";

  return {
    metadataBase: new URL(siteUrl),

    title: {
      default: siteName,
      template: `%s | ${siteName}`,
    },

    description,

    icons: settings?.faviconUrl
      ? {
          icon: settings.faviconUrl,
        }
      : undefined,

    openGraph: {
      title: siteName,
      description,
      type: "website",
      images: settings?.logoUrl
        ? [
            {
              url: settings.logoUrl,
              alt: siteName,
            },
          ]
        : undefined,
    },

    twitter: {
      card: "summary_large_image",
      title: siteName,
      description,
      images: settings?.logoUrl ? [settings.logoUrl] : undefined,
    },
  };
}

// Runs before the first paint, so the page never flashes the wrong theme.
const themeScript = `(() => {
  let theme;
  try { theme = localStorage.getItem("theme"); } catch {}
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${figtree.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
