import type { ExternalRef } from "@/src/config/site";

export default function RepoLinks({ links }: { links: ExternalRef[] }) {
  return (
    <span className="flex min-w-0 flex-wrap gap-x-4 gap-y-1">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="legal-link break-all !text-[13px] !text-[var(--text)]"
        >
          {link.label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </span>
  );
}
