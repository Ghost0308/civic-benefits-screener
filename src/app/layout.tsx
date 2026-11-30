import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Public_Sans, Zilla_Slab } from "next/font/google";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

const zillaSlab = Zilla_Slab({
  variable: "--font-zilla-slab",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Adhikar - Check the benefits your household may qualify for",
    template: "%s · Adhikar",
  },
  description:
    "A free, private benefits check for Indian households. Answer a few questions and see which central government schemes may fit, with the documents and official links you need.",
  applicationName: "Adhikar",
  keywords: [
    "government benefits India",
    "benefits eligibility check",
    "PM-KISAN",
    "Ayushman Bharat",
    "Ujjwala",
    "Atal Pension Yojana",
    "Sukanya Samriddhi",
    "MGNREGA",
    "scholarships",
  ],
  authors: [{ name: "Adhikar" }],
  creator: "Adhikar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Adhikar",
    title: "Adhikar - Check the benefits your household may qualify for",
    description:
      "A short, private check of seven central government schemes. See what fits, what to verify, and where to apply.",
  },
  twitter: {
    card: "summary",
    title: "Adhikar - Check the benefits your household may qualify for",
    description:
      "A short, private check of seven central government schemes. See what fits, what to verify, and where to apply.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#edf2ed",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${publicSans.variable} ${zillaSlab.variable} ${plexMono.variable} h-full`}
    >
      <body className="min-h-full antialiased" suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="flex min-h-screen flex-col">{children}</div>
      </body>
    </html>
  );
}
