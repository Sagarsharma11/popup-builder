import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

// ✅ Google Font: Outfit
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

// ✅ Metadata for Popup Builder
export const metadata: Metadata = {
  title: "Popup Builder - Create Custom Popups Easily",
  description: "Design, customize, and deploy interactive popups for your website with our easy-to-use Popup Builder.",
  keywords: [
    "popup builder",
    "custom popups",
    "website popups",
    "interactive popups",
    "popup designer",
    "marketing popups",
    "lead capture",
  ],
  authors: [{ name: "Your Company Name", url: "https://yourwebsite.com" }],
  openGraph: {
    title: "Popup Builder - Create Custom Popups Easily",
    description: "Design, customize, and deploy interactive popups for your website quickly and easily.",
    url: "https://yourwebsite.com",
    siteName: "Popup Builder",
    images: [
      {
        url: "https://yourwebsite.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Popup Builder Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Popup Builder - Create Custom Popups Easily",
    description: "Design, customize, and deploy interactive popups for your website quickly and easily.",
    images: ["https://yourwebsite.com/og-image.png"],
    site: "@yourTwitterHandle",
    creator: "@yourTwitterHandle",
  },
};

// ✅ RootLayout Component
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
