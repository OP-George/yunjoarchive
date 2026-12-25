import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HomeEditorial } from "@/components/home-editorial";

export const metadata: Metadata = {
  title: "about",
};

export default function AboutPage() {
  return (
    <div className="min-h-full">
      <SiteHeader />
      <main className="pb-20 pt-10 sm:pb-28 sm:pt-14">
        <HomeEditorial />
      </main>
      <SiteFooter />
    </div>
  );
}
