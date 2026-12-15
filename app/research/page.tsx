import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Footer from "@/components/Footer";
import ModelCard from "@/components/ModelCard";
import RepoLinks from "@/components/RepoLinks";
import Reveal from "@/components/Reveal";
import ScrollFX from "@/components/ScrollFX";
import TrackList from "@/components/TrackList";
import VideoBackdrop from "@/components/VideoBackdrop";
import { getPublishedPosts } from "@/lib/posts";
import { COUNTS, HVAC, HVAC_REPOS, PAPERS, numberWord } from "@/src/config/site";

export const metadata: Metadata = pageMetadata({
  path: "/research",
  title: "Research",
  description:
    `${numberWord(COUNTS.tracks)} research tracks on small, local models doing regulated work: domain fine-tuning, evaluation, sovereign inference, agentic systems, retrieval for regulation, AI security and physical systems.`,
});

export default function ResearchPage() {
  const posts = getPublishedPosts();

  return (
    <>
      <VideoBackdrop variant="inner" />
      <ScrollFX />

      <main id="main">
        <section className="section-tight pt-12 md:pt-16">
          <div className="container-lab" data-hero-parallax>
            <h1 className="display h-page">
              Can small, local models do regulated work, and how would we know?
            </h1>

            <p className="lede mt-7">
              {numberWord(COUNTS.tracks)} tracks. Each one has a question we can
              answer in public and a first output we can show you.{" "}
              {numberWord(COUNTS.tracksInProgress)} are running now;{" "}
              {numberWord(COUNTS.tracksPlanned).toLowerCase()} are planned in the
              order we would take them. {numberWord(COUNTS.tracksPublished)}{" "}
              {COUNTS.tracksPublished === 1 ? "is" : "are"} published.
            </p>
          </div>
        </section>

        <section aria-labelledby="tracks-heading" className="pb-4">
          <div className="container-lab">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[color:var(--line)] pb-4">
                <h2
                  id="tracks-heading"
                  className="text-[13px] font-medium text-white"
                >
                  The {numberWord(COUNTS.tracks).toLowerCase()} tracks
                </h2>
                <span className="text-[12px] text-[var(--muted)]">
                  Status is reviewed before each report
                </span>
              </div>
            </Reveal>
            <TrackList />
          </div>
        </section>

        <section aria-labelledby="published-heading" className="section-tight pb-0">
          <div className="container-lab">
            <Reveal>
              <h2 id="published-heading" className="display h-section mb-6">
                Published models
              </h2>
              <div className="border-t border-[color:var(--line)] pt-5">
                <p className="mb-4 max-w-[68ch] text-[14px] leading-relaxed text-white/70">
                  {HVAC.name}, on Hugging Face.
                </p>
                <RepoLinks links={HVAC_REPOS} />
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="model-heading" className="section-tight">
          <div className="container-lab">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <h2 id="model-heading" className="display h-section">
                  The first model
                </h2>
                <p className="max-w-[46ch] text-[13px] leading-relaxed text-[var(--muted)]">
                  Trained on Kaggle 2× T4 hardware. Every evaluation number is
                  withheld until the harness and the held-out set are frozen.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <ModelCard />
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="papers-heading" className="section-tight pt-0">
          <div className="container-lab">
            <Reveal>
              <h2 id="papers-heading" className="display h-section mb-6">
                Reports and papers
              </h2>
            </Reveal>

            <div className="border-t border-[color:var(--line)]">
              {PAPERS.map((paper, index) => (
                <Reveal key={paper.id} delay={index * 0.06}>
                  <article className="grid gap-3 border-b border-[color:var(--line)] py-6 md:grid-cols-[180px_minmax(0,1fr)_auto] md:items-baseline md:gap-8">
                    <span className="mono text-[var(--muted)]">{paper.kind}</span>
                    <h3 className="max-w-[60ch] text-[15px] font-normal leading-relaxed text-white">
                      {paper.title}
                    </h3>
                    <span className="flex items-baseline gap-3 text-[12.5px] text-[var(--muted)] md:justify-self-end">
                      {paper.date ? (
                        <>
                          <span>{paper.date}</span>
                          <span aria-hidden="true" className="text-white/20">
                            /
                          </span>
                        </>
                      ) : null}
                      <span>{paper.status}</span>
                    </span>
                  </article>
                </Reveal>
              ))}
            </div>

            <p className="mt-5 text-[12px] leading-relaxed text-[var(--muted)]">
              Nothing here is published yet. Dates are set when a report passes
              internal review, not before.
            </p>
          </div>
        </section>

        <section aria-labelledby="updates-heading" className="section-tight pt-0">
          <div className="container-lab">
            <Reveal>
              <h2 id="updates-heading" className="display h-section mb-6">
                Latest updates
              </h2>
            </Reveal>

            {posts.length === 0 ? (
              <p className="border-t border-[color:var(--line)] pt-5 text-[14px] leading-relaxed text-[var(--muted)]">
                No updates published yet. Write-ups appear here when they are
                ready.
              </p>
            ) : (
              <ul className="border-t border-[color:var(--line)]">
                {posts.map((post) => (
                  <li
                    key={post.slug}
                    className="border-b border-[color:var(--line)] py-6"
                  >
                    <h3 className="text-[15px] font-normal leading-relaxed text-white">
                      {post.title}
                    </h3>
                    {post.summary ? (
                      <p className="mt-2 max-w-[60ch] text-[14px] leading-relaxed text-white/70">
                        {post.summary}
                      </p>
                    ) : null}
                    {post.date ? (
                      <p className="mt-2 text-[12.5px] text-[var(--muted)]">
                        {post.date}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
