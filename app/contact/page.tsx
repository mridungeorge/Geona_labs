import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ScrollFX from "@/components/ScrollFX";
import VideoBackdrop from "@/components/VideoBackdrop";
import { CONTACT, ENGAGEMENTS, SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Three ways to work with Geona Labs: a private AI pilot, a fine-tune and evaluation, or an AI security assessment.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <VideoBackdrop variant="inner" />
      <ScrollFX />

      <main id="main">
        <section className="section-tight pt-12 md:pt-16">
          <div className="container-lab" data-hero-parallax>
            <h1 className="display h-page">Work with us</h1>
            <p className="lede mt-7">
              Three ways to start. All of them begin with a problem you can
              describe and data you can keep. We work from {SITE.location}.
            </p>
          </div>
        </section>

        <section aria-label="Engagements and enquiry" className="pb-16 md:pb-24">
          <div className="container-lab">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16">
              <div>
                <Reveal>
                  <h2 className="text-[13px] font-medium text-white">
                    Engagements
                  </h2>
                </Reveal>

                <div className="mt-4 border-t border-[color:var(--line)]">
                  {ENGAGEMENTS.map((item, index) => (
                    <Reveal key={item.id} delay={index * 0.06}>
                      <article className="border-b border-[color:var(--line)] py-6">
                        <div className="flex items-baseline gap-3">
                          <span className="mono text-[var(--muted)]">
                            0{index + 1}
                          </span>
                          <h3 className="text-[17px] font-medium text-white">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-2 max-w-[52ch] pl-[30px] text-[14px] leading-relaxed text-white/70">
                          {item.body}
                        </p>
                      </article>
                    </Reveal>
                  ))}
                </div>

                <Reveal delay={0.12}>
                  <div className="mt-8">
                    <h2 className="text-[13px] font-medium text-white">
                      Elsewhere
                    </h2>
                    <dl className="mt-4 border-t border-[color:var(--line)]">
                      <div className="grid gap-1 border-b border-[color:var(--line)] py-3 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-baseline">
                        <dt className="text-[12px] text-[var(--muted)]">Email</dt>
                        <dd className="text-[13.5px]">
                          <span className="placeholder">{CONTACT.email}</span>
                        </dd>
                      </div>
                      {CONTACT.links.map((link) => (
                        <div
                          key={link.label}
                          className="grid gap-1 border-b border-[color:var(--line)] py-3 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-baseline"
                        >
                          <dt className="text-[12px] text-[var(--muted)]">
                            {link.label}
                          </dt>
                          <dd className="text-[13.5px]">
                            <span className="placeholder">{link.value}</span>
                          </dd>
                        </div>
                      ))}
                      <div className="grid gap-1 py-3 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-baseline">
                        <dt className="text-[12px] text-[var(--muted)]">
                          Security
                        </dt>
                        <dd className="text-[13.5px]">
                          <span className="placeholder">{CONTACT.security}</span>
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted)]">
                      Profile links and the inbox are not published yet. They are
                      marked rather than faked.
                    </p>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.08}>
                <div className="card p-5 md:p-7" data-scroll-drift>
                  <h2 className="display text-[clamp(22px,2.4vw,28px)] leading-tight">
                    Send a short brief
                  </h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">
                    Name, email and what you are working on. Typical reply time:{" "}
                    {CONTACT.responseTime}.
                  </p>
                  <div className="mt-6">
                    <ContactForm />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
