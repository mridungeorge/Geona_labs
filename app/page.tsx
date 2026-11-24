import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import VideoBackdrop from "@/components/VideoBackdrop";
import Footer from "@/components/Footer";
import HomeSections from "@/components/HomeSections";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <VideoBackdrop variant="home" />

      <div className="home-shell">
        <main id="main" className="home-main">
          <Hero />
        </main>

        <div className="home-stats">
          <div className="container-lab">
            <Stats />
          </div>
        </div>
      </div>

      <HomeSections />
      <Footer />
    </>
  );
}
