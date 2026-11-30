import type { Metadata } from "next";
import { EB_Garamond, Open_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-5F0RY0172V";

/*
 * The source site self-hosts exactly these two families through HubSpot's
 * /_hcms/googlefonts/ endpoint:
 *   Open Sans   400, 700          -> body copy
 *   EB Garamond 400, 500, 600, 700 -> every h1-h6
 */
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-open-sans",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-eb-garamond",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://auradental.ai"),
  title: "Aura Dental | Dental Clinic in Madinaguda, Hyderabad",
  description:
    "Visit Aura Dental in Madinaguda, Hyderabad, for comfort-first dental care led by Dr. Siva Nagini, with personalised treatment in a welcoming setting.",
  icons: { icon: "/images/favicon.ico" },
  openGraph: {
    title: "Aura Dental | Dental Clinic in Madinaguda, Hyderabad",
    description:
      "Visit Aura Dental in Madinaguda, Hyderabad, for comfort-first dental care led by Dr. Siva Nagini, with personalised treatment in a welcoming setting.",
    url: "https://auradental.ai",
    images: [{ url: "/images/home.jpg", width: 1201, height: 631, alt: "home" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura Dental | Dental Clinic in Madinaguda, Hyderabad",
    description:
      "Visit Aura Dental in Madinaguda, Hyderabad, for comfort-first dental care led by Dr. Siva Nagini, with personalised treatment in a welcoming setting.",
    images: ["/images/home.jpg"],
  },
  verification: {
    google: "ixjLCiT9Az9i6AR0urdKBGyfb9SEQjmspgbhulK5jp8",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${openSans.variable} ${ebGaramond.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-white antialiased">
        {children}

        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
