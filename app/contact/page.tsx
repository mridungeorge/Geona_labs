import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { pageMetadata } from "@/lib/metadata";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ScrollFX from "@/components/ScrollFX";
import VideoBackdrop from "@/components/VideoBackdrop";
import { CONTACT, ENGAGEMENTS, SITE } from "@/src/config/site";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "Three ways to work with Reddara Labs: a private AI pilot, a fine-tune and evaluation, or an AI security assessment.",
});

export default function ContactPage() {
  const elsewhere = [
    ...(CONTACT.email
      ? [{ label: "Email", text: CONTACT.email, href: `mailto:${CONTACT.email}`, external: false }]
      : []),
    ...CONTACT.links.flatMap((link) =>
      link.href ? [{ label: link.label, text: link.href.replace(/^https?:\/\//, ""), href: link.href, external: true }] : [],
    ),
    ...(CONTACT.security
      ? [{ label: "Security", text: CONTACT.security, href: `mailto:${CONTACT.security}`, external: false }]
      : []),
  ];

  return (
    <>
      <VideoBackdrop variant="inner" />
      <ScrollFX />

      <main id="main">
        <section className="section-tight !pb-[clamp(56px,8vw,120px)] pt-12 md:pt-16">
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
                  <h2 className="display text-[clamp(24px,2.6vw,32px)]">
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
                    <h2 className="display text-[clamp(24px,2.6vw,32px)]">
                      Elsewhere
                    </h2>
                    <dl className="mt-4 border-t border-[color:var(--line)]">
                      {elsewhere.map((item) => (
                        <div
                          key={item.label}
                          className="grid gap-1 border-b border-[color:var(--line)] py-3 last:border-b-0 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-baseline"
                        >
                          <dt className="text-[12px] text-[var(--muted)]">
                            {item.label}
                          </dt>
                          <dd className="text-[13.5px]">
                            <a
                              href={item.href}
                              className="link-arrow"
                              {...(item.external
                                ? { target: "_blank", rel: "noopener noreferrer" }
                                : {})}
                            >
                              {item.text}
                            </a>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.08}>
                <div className="card p-5 md:p-7" data-scroll-drift>
                  <h2 className="display text-[clamp(22px,2.4vw,28px)] leading-tight">
                    Send a short brief
                  </h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">
                    Name, email and what you are working on.
                    {CONTACT.responseTime
                      ? ` Typical reply time: ${CONTACT.responseTime}.`
                      : ""}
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
