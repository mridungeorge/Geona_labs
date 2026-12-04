import Link from "next/link";
import type { DevProduct } from "@/src/config/site";
import StatusBadge from "./StatusBadge";

export default function DevProductCard({ product }: { product: DevProduct }) {
  return (
    <article className="card flex h-full scroll-mt-28 flex-col p-5 md:p-7" id={product.id}>
      <StatusBadge status={product.status} />
      <h3 className="display mt-5 text-[clamp(28px,3vw,38px)] leading-none">
        {product.name}
      </h3>
      <p className="mt-4 text-[14.5px] leading-relaxed text-white/70">
        {product.description}
      </p>
      <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-white/70">
        {product.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        <p className="border-t border-[color:var(--line)] pt-4 text-[13px] leading-relaxed text-[var(--muted)]">
          {product.audience}
        </p>
        {product.research ? (
          <Link href={product.research.href} className="link-arrow mt-3">
            {product.research.label}
          </Link>
        ) : null}
      </div>
    </article>
  );
}
