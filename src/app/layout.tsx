import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import ThemeScript from "@/components/ui/ThemeScript";
import { prisma } from "@/lib/prisma";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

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

    icons: {
      icon: settings?.faviconUrl || "/icon.png",
      apple: "/apple-icon.png",
    },

    openGraph: {
      title: siteName,
      description,
      type: "website",
      url: "/",
    },

    twitter: {
      card: "summary_large_image",
      title: siteName,
      description,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${figtree.variable} antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
