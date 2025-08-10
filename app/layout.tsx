import type { Metadata } from "next";
import localFont from "next/font/local";
import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";

import "./globals.css";
import { auth } from "@/auth";
import { Toaster } from "@/components/ui/toaster";
import ThemeProvider from "@/context/Theme";

const inter = localFont({
  src: "./fonts/InterVF.ttf",
  variable: "--font-inter",
  weight: "100 200 300 400 500 700 800 900",
});

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGroteskVF.ttf",
  variable: "--font-space-grotesk",
  weight: "300 400 500 700",
});

export const metadata: Metadata = {
  title: "Sapson Pharma – Best PCD pharma company",
  description:
    "Sapson Pharma offers high-quality pharmaceutical products for wholesale and retail customers. Explore our range of tablets, injections, syrups, and softgels. Get detailed product info and send inquiries directly.",
  icons: {
    icon: "/images/sapson-icon.jpg",
  },
  keywords: [
    // Core Pharma & PCD Franchise
    "PCD pharma franchise in India",
    "Best PCD pharma company",
    "Top PCD pharma companies in India",
    "PCD pharma company price list",
    "Monopoly PCD pharma franchise",
    "Third-party pharma manufacturing India",
    "Contract pharma manufacturing services",
    "Generic medicine supplier in India",
    "Ethical pharmaceutical products",
    "Pharmaceutical distributor in India",

    // Wholesale & Retail Medicines
    "Wholesale medicine suppliers in India",
    "Buy medicines online wholesale",
    "Retail pharmaceutical products supplier",
    "Pharma wholesale market India",
    "Bulk medicine suppliers",
    "Wholesale generic medicines",
    "Pharma stockist in India",
    "Medicine distributor for retailers",
    "Softgel capsules wholesale",
    "Syrups and suspensions wholesale",

    // Location-Based Pharma Franchise
    "PCD pharma franchise in Ambala",
    "PCD pharma franchise in Chandigarh",
    "PCD pharma franchise in Delhi NCR",
    "PCD pharma franchise in Gujarat",
    "PCD pharma franchise in Baddi Himachal Pradesh",
    "PCD pharma franchise in Telangana",
    "PCD pharma franchise in Kerala",
    "PCD pharma franchise in Maharashtra",
    "PCD pharma franchise in West Bengal",
    "PCD pharma franchise in Punjab",
    "PCD pharma franchise in Haryana",
    "PCD pharma franchise in Uttarakhand",

    // Product-Specific
    "Tablets supplier in India",
    "Injectable medicines manufacturer",
    "Dry syrups supplier",
    "Softgel capsules manufacturer India",
    "Antibiotic tablets wholesale",
    "Multivitamin capsules supplier",
    "Ayurvedic medicines PCD franchise",
    "Pain relief medicines supplier",
    "Pediatric medicine range PCD pharma",
    "Cardiac diabetic medicine franchise",

    // Long-Tail Buying Intent
    "How to start a PCD pharma franchise in India",
    "Cost to start PCD pharma company in India",
    "Best PCD pharma franchise with own manufacturing",
    "Monopoly rights PCD pharma franchise",
    "Pharma franchise with product list PDF",
    "Top-rated pharma distributors in India",
    "Profitable PCD pharma business ideas",
    "Best franchise pharma company for beginners",
    "Pharma franchise with marketing support",

    // Brand + Services
    "Sapson Pharma franchise",
    "Sapson Pharma price list",
    "Sapson Pharma product catalog",
    "Sapson Pharma distributor in India",
    "Sapson Pharma monopoly rights",
    "Sapson Pharma third-party manufacturing",
  ],
  metadataBase: new URL("https://www.sapsonpharma.com"),
  authors: [
    {
      name: "Sapson Pharma",
      url: "https://www.sapsonpharma.com",
    },
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      // 'de-DE': '/de-DE',
    },
  },
  openGraph: {
    title: "Sapson Pharma – Best PCD pharma company",
    description:
      "Explore Sapson Pharma's wide range of tablets, injections, syrups, and softgels. Serving wholesale and retail customers with trusted, high-quality pharmaceutical products.",
    url: "https://www.sapsonpharma.com",
    siteName: "Sapson Pharma",
    images: [
      {
        url: "/images/Sapson-logo.png", // should be 1200x630 for best results
        width: 1200,
        height: 630,
        alt: "Sapson Pharma – Your Trusted Pharmaceutical Partner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sapson Pharma – Pharmaceutical Products & Inquiries",
    description:
      "Buy tablets, injections, syrups, and softgels from Sapson Pharma. Wholesale & retail pharmaceutical solutions.",
    images: ["/images/Sapson-logo.png"],
  },
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const session = await auth();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <SessionProvider session={session}>
        <body
          className={`${inter.className} ${spaceGrotesk.variable} antialiased`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
          <Toaster />
        </body>
      </SessionProvider>
    </html>
  );
};

export default RootLayout;
