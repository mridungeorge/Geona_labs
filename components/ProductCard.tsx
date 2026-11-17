import Link from "next/link";
import type { Product } from "@/lib/config";
import StatusBadge from "./StatusBadge";

type Props = { product: Product; featured?: boolean };

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-arrow"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-[color:var(--line)] py-3.5 last:border-b-0 sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-4">
      <dt className="text-[11.5px] leading-relaxed text-[var(--muted)]">{label}</dt>
      <dd className="text-[13.5px] leading-relaxed text-white">{children}</dd>
    </div>
  );
}

export default function ProductCard({ product, featured = false }: Props) {
  if (featured) {
    return (
      <article className="card p-5 md:p-8 lg:p-10" id={product.id}>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={product.status} />
              <span className="meta">Flagship</span>
            </div>
            <h2 className="display h-section mt-5">{product.name}</h2>
            <p className="lede mt-4">{product.summary}</p>
            {product.researchHref ? (
              <Link href={product.researchHref} className="link-arrow mt-6">
                {product.researchLabel}
              </Link>
            ) : null}
          </div>

          <div className="flex min-w-0 flex-col">
            <dl>
              <DetailRow label="Who it is for">{product.audience}</DetailRow>
              <DetailRow label="Data handling">{product.dataHandling}</DetailRow>
              <DetailRow label="Pricing">
                <span className="placeholder">{product.pricing}</span>
              </DetailRow>
            </dl>
            {product.href ? (
              <div className="mt-6">
                <ExternalLink href={product.href}>
                  {product.cta ?? `Open ${product.name}`}
                </ExternalLink>
              </div>
            ) : null}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card flex h-full flex-col p-5 md:p-7" id={product.id}>
      <StatusBadge status={product.status} />
      <h2 className="display mt-5 text-[clamp(28px,3vw,38px)] leading-none">
        {product.name}
      </h2>
      <p className="mt-4 text-[14.5px] leading-relaxed text-white/70">
        {product.summary}
      </p>
      <p className="mt-4 border-t border-[color:var(--line)] pt-4 text-[13px] leading-relaxed text-[var(--muted)]">
        {product.audience}
      </p>
      <div className="mt-auto pt-5">
        {product.href ? (
          <ExternalLink href={product.href}>Open {product.name}</ExternalLink>
        ) : (
          <span className="text-[13px] text-[var(--muted)]">
            No public link yet. Research preview only.
          </span>
        )}
      </div>
    </article>
  );
}
