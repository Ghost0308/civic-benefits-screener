import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Screener } from "@/components/screener/Screener";

export const metadata: Metadata = {
  title: "Benefits check",
  description:
    "Check seven central government schemes in about three minutes. Private, free, and no login required.",
  alternates: {
    canonical: "/screener",
  },
};

export default function ScreenerPage() {
  return (
    <>
      <SiteHeader showAction={false} />
      <main id="main" className="flex-1">
        <Screener />
      </main>
      <SiteFooter />
    </>
  );
}
