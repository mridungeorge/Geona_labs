import Link from "next/link";
import Reveal from "./Reveal";
import StatusBadge from "./StatusBadge";
import { ABOUT, IN_DEVELOPMENT, PRODUCTS } from "@/src/config/site";

export default function HomeSections() {
  return (
    <div className="relative z-[1]">
      <section
        id="products"
        aria-labelledby="home-products-heading"
        className="container-lab scroll-mt-24 pt-[clamp(80px,10vw,160px)]"
      >
        <Reveal>
          <h2 id="home-products-heading" className="display h-section mb-10 md:mb-14">
            Products
          </h2>
        </Reveal>
        <ul className="border-t border-[color:var(--line)]">
          {PRODUCTS.map((product, index) => (
            <li key={product.id} className="border-b border-[color:var(--line)]">
              <Reveal delay={index * 0.06}>
                <Link
                  href={`/products#${product.id}`}
                  className="grid items-center gap-x-12 gap-y-3 py-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.6fr)_150px] md:py-10"
                >
                  <h3 className="display text-[clamp(32px,4vw,48px)] leading-none">
                    {product.name}
                  </h3>
                  <span className="text-[16px] leading-relaxed text-white/80">
                    {product.tagline}
                  </span>
                  <span className="md:justify-self-end">
                    <StatusBadge status={product.status} />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[14px] text-[var(--muted)]">
          Each row opens its entry on the Products page.
        </p>
        <Link href={`/products#${IN_DEVELOPMENT.id}`} className="link-arrow mt-3">
          Also in development:{" "}
          {IN_DEVELOPMENT.products.map((product) => product.name).join(" and ")}
          {"\u00a0"}→
        </Link>
      </section>

      <section
        aria-labelledby="about-heading"
        className="container-lab py-[clamp(80px,10vw,160px)]"
      >
        <Reveal>
          <div className="grid gap-10 md:grid-cols-2 md:gap-24">
            <h2 id="about-heading" className="display h-section">
              {ABOUT.heading}
            </h2>
            <div className="min-w-0">
              <p className="max-w-[44ch] text-[clamp(18px,1.6vw,22px)] leading-[1.55] text-white">
                {ABOUT.body}
              </p>
              <p className="mt-8 text-[15px] text-[var(--muted)]">{ABOUT.founded}</p>
              <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-[var(--muted)]">
                {ABOUT.study}
              </p>
              <a
                href={ABOUT.portfolio.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow mt-2"
              >
                {ABOUT.portfolio.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
