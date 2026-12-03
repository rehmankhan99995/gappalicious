import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://gappalicious.pk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gappalicious | Desi Crunch, Chocolaty Punch!",
    template: "%s | Gappalicious",
  },
  description:
    "Meet chocolate-filled gol gappa: crispy shells, creamy chocolate and premium almonds, cashews and pistachios. Fresh, playful treats from Gappalicious Pakistan.",
  keywords: [
    "Gappalicious",
    "chocolate gol gappa",
    "chocolate pani puri",
    "Pakistani desserts",
    "gol gappa gift box",
    "desi treats",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteUrl,
    siteName: "Gappalicious",
    title: "Gappalicious | Desi Crunch, Chocolaty Punch!",
    description:
      "Crispy gol gappa shells, creamy chocolate and premium dry fruits. A playful new Pakistani dessert.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Gappalicious chocolate-filled gol gappa" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gappalicious | Desi Crunch, Chocolaty Punch!",
    description: "Crispy gol gappa shells. Creamy chocolate. Desi crunch.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/images/logo.svg",
    shortcut: "/images/logo.svg",
    apple: "/images/logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF9F5",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
