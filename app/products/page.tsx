import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import Footer from "@/components/Footer";
import DevProductCard from "@/components/DevProductCard";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import ScrollFX from "@/components/ScrollFX";
import VideoBackdrop from "@/components/VideoBackdrop";
import { COUNTS, IN_DEVELOPMENT, PRODUCTS, numberWord } from "@/src/config/site";

export const metadata: Metadata = pageMetadata({
  path: "/products",
  title: "Products",
  description:
    `CareCert, trase and ExiLnk: ${numberWord(COUNTS.products).toLowerCase()} products from Reddara Labs, ${numberWord(COUNTS.live).toLowerCase()} live today, each one checkable rather than announced.`,
});

export default function ProductsPage() {
  const flagship = PRODUCTS.find((product) => product.flagship);
  const rest = PRODUCTS.filter((product) => !product.flagship);

  return (
    <>
      <VideoBackdrop variant="inner" />
      <ScrollFX />

      <main id="main">
        <section className="section-tight pt-12 md:pt-16">
          <div className="container-lab" data-hero-parallax>
            <h1 className="display h-page">
              {numberWord(COUNTS.products)} products. {numberWord(COUNTS.live)} live today.
            </h1>
            <p className="lede mt-7">
              Everything the lab ships stays a link you can open and check, not a
              claim on a slide. If a number is not ready, the page says so.
            </p>
          </div>
        </section>

        <section aria-label="Flagship product" className="pb-5">
          <div className="container-lab">
            {flagship ? (
              <Reveal>
                <div data-scroll-drift>
                  <ProductCard product={flagship} featured />
                </div>
              </Reveal>
            ) : null}
          </div>
        </section>

        <section aria-label="Other products" className="section-tight pt-0">
          <div className="container-lab">
            <div className="grid gap-5 md:grid-cols-2">
              {rest.map((product, index) => (
                <Reveal key={product.id} delay={index * 0.08} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--line)] pt-6">
                <p className="max-w-[48ch] text-[13px] leading-relaxed text-[var(--muted)]">
                  Product status is reviewed with the research that supports it.
                  A preview is not a release, and this page will say so.
                </p>
                <Link href="/research" className="link-arrow">
                  See the research behind them
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id={IN_DEVELOPMENT.id}
          aria-labelledby="in-development-heading"
          className="section-tight scroll-mt-24 pt-0"
        >
          <div className="container-lab">
            <Reveal>
              <h2 id="in-development-heading" className="display h-section">
                {IN_DEVELOPMENT.heading}
              </h2>
              <p className="lede mb-8 mt-4">{IN_DEVELOPMENT.intro}</p>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2">
              {IN_DEVELOPMENT.products.map((product, index) => (
                <Reveal key={product.id} delay={index * 0.08} className="h-full">
                  <DevProductCard product={product} />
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
