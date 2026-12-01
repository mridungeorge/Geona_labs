import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import VideoBackdrop from "@/components/VideoBackdrop";

export const metadata: Metadata = pageMetadata({
  path: "/responsible-ai",
  title: "Responsible AI",
  description:
    "How Reddara Labs works: evaluation before claims, visible gaps, human sign-off and local data by default.",
});

const commitments = [
  {
    title: "Evaluation before claims",
    body: "A model goes public with its evaluation, not before it. Where a number is not ready, the page shows Pending instead of an estimate.",
  },
  {
    title: "Gaps stay visible",
    body: "Every evaluation reports where the model fails, not only where it wins. A score without a failure mode is marketing.",
  },
  {
    title: "A person signs off",
    body: "No product in a regulated workflow ends in a model decision. The model drafts, a qualified person reviews and signs.",
  },
  {
    title: "Local by default",
    body: "The research exists to keep regulated data inside the organisation that owns it. Where that is not possible, we say why.",
  },
  {
    title: "No invented proof",
    body: "No logos, testimonials, uptime figures or benchmark scores appear on this site unless they are real and attributable. Gaps are deliberate.",
  },
  {
    title: "Security is part of the evaluation",
    body: "Model security is a research track here, not an afterthought: the same work that ships a model also asks how it can be broken.",
  },
];

export default function ResponsibleAiPage() {
  return (
    <>
      <VideoBackdrop variant="inner" />

      <main id="main">
        <section className="section-tight !pb-[clamp(56px,8vw,120px)] pt-12 md:pt-16">
          <div className="container-lab">
            <h1 className="display h-page">
              The rules the lab works under.
            </h1>
            <p className="lede mt-7">
              These are working commitments, published so they can be checked
              against what we actually ship.
            </p>
          </div>
        </section>

        <section className="pb-16 md:pb-24">
          <div className="container-lab">
            <div className="grid gap-x-12 border-t border-[color:var(--line)] md:grid-cols-2">
              {commitments.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="h-full border-b border-[color:var(--line)] py-6">
                    <div className="flex items-baseline gap-3">
                      <span className="mono text-[var(--muted)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-[18px] font-medium text-white">
                        {item.title}
                      </h2>
                    </div>
                    <p className="mt-2 max-w-[54ch] pl-[30px] text-[14px] leading-relaxed text-white/70">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
