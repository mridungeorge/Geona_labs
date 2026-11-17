import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import VideoBackdrop from "@/components/VideoBackdrop";
import { CONTACT, FOOTER_LINKS, SITE } from "@/lib/config";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <>
      <VideoBackdrop variant="home" />

      <div className="home-shell">
        <main id="main" className="home-main">
          <Hero />
        </main>

        <footer className="home-stats">
          <div className="container-lab">
            <Stats />
          </div>
          <div className="container-lab">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-0 border-t border-[color:var(--line)] py-1">
              <span className="text-[11.5px] text-[var(--muted)]">
                &copy; {year} {SITE.name}
              </span>
              <span className="text-[11.5px] text-[var(--muted)]">
                {CONTACT.abn}
              </span>
              {FOOTER_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="legal-link !text-[11.5px]"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/contact" className="legal-link !text-[11.5px]">
                Security contact: {CONTACT.security}
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
