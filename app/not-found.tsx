import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import VideoBackdrop from "@/components/VideoBackdrop";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <VideoBackdrop variant="inner" />
      <main id="main" className="flex min-h-[70dvh] items-center">
        <div className="container-lab">
          <h1 className="display h-page">
            Nothing is mapped to this address.
          </h1>
          <p className="lede mt-6">
            The page moved, or it never existed. The research is still where it
            was.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="cta-glow">
              Back to the lab
            </Link>
            <Link href="/research" className="pill-dark">
              Read our research
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
