import Link from "next/link";
import LabMark from "./LabMark";
import { CONTACT, FOOTER_LINKS, NAV, SITE } from "@/src/config/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container-lab py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Reddara Labs, home"
            >
              <span className="logo-button h-10 w-10">
                <LabMark size={32} />
              </span>
              <span className="text-[13.5px] font-medium">{SITE.name}</span>
            </Link>
            <p className="mt-4 max-w-[34ch] text-[12.5px] leading-relaxed text-[var(--muted)]">
              {SITE.tagline}
            </p>
            <p className="mt-1 text-[12.5px] text-[var(--muted)]">{SITE.location}</p>
          </div>

          <nav aria-label="Footer" className="flex gap-10">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="legal-link !text-[13px] !text-white/80 hover:!text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="legal-link !text-[13px]">
                    {item.label}
                  </Link>
                </li>
              ))}
              {CONTACT.security ? (
                <li>
                  <a href={`mailto:${CONTACT.security}`} className="legal-link !text-[13px]">
                    Security contact: {CONTACT.security}
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-[color:var(--line)] pt-5">
          <span className="text-[12px] text-[var(--muted)]">
            &copy; {year} {SITE.name}
          </span>
          {CONTACT.abn ? (
            <span className="text-[12px] text-[var(--muted)]">ABN {CONTACT.abn}</span>
          ) : null}
          <span className="text-[12px] text-[var(--muted)]">
            Built in Melbourne, Australia
          </span>
        </div>
      </div>
    </footer>
  );
}
