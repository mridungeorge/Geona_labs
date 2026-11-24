import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import VideoBackdrop from "@/components/VideoBackdrop";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy",
  description:
    "What this website collects, which is to say: no cookies, no analytics and no tracking.",
});

const points = [
  {
    title: "No cookies, no analytics",
    body: "This site sets no cookies and runs no analytics, advertising or session-recording scripts. There is nothing to consent to because there is nothing collecting.",
  },
  {
    title: "Fonts are self-hosted",
    body: "Typefaces are served from this domain. No font request goes to Google or any other third party.",
  },
  {
    title: "The background film",
    body: "The film is served from a third-party CDN, so that request discloses your IP address and user agent to the CDN operator in the ordinary way.",
  },
  {
    title: "Hosting logs",
    body: "The hosting provider may keep standard request logs.",
  },
  {
    title: "The contact form",
    body: "Your name, email address, organisation and message are sent to this site\u2019s server and forwarded by email through Resend to the lab\u2019s inbox. The site does not store them in a database. Your IP address is held in server memory briefly to limit repeated submissions. Do not paste sensitive or personal information into the form.",
  },
  {
    title: "Email",
    body: "Messages you send us, by the form or by email, are used to reply to you and for nothing else.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <VideoBackdrop variant="inner" />

      <main id="main">
        <section className="section-tight !pb-[clamp(56px,8vw,120px)] pt-12 md:pt-16">
          <div className="container-lab">
            <h1 className="display h-page">
              What this site collects. Almost nothing.
            </h1>
            <p className="lede mt-7">
              This page describes the website, not the products. Each product
              carries its own notice.
            </p>
          </div>
        </section>

        <section className="pb-16 md:pb-24">
          <div className="container-lab">
            <div className="max-w-[760px] border-t border-[color:var(--line)]">
              {points.map((point, index) => (
                <Reveal key={point.title} delay={index * 0.05}>
                  <div className="border-b border-[color:var(--line)] py-6">
                    <h2 className="text-[18px] font-medium text-white">
                      {point.title}
                    </h2>
                    <p className="mt-2 max-w-[68ch] text-[14px] leading-relaxed text-white/70">
                      {point.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 max-w-[760px] text-[12px] leading-relaxed text-[var(--muted)]">
              This notice is a working draft and not legal advice.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
