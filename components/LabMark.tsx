type Props = {
  size?: number;
  title?: string;
};

/**
 * The lab mark: an R standing on a eucalyptus ground line. Drawn on
 * a 48-unit grid; two strokes do the work, so it stays legible at 16px.
 */
export default function LabMark({ size = 26, title }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M16 35V9H25A6.5 6.5 0 0 1 25 22H16M23.4 22L33 35"
        strokeWidth="4"
        style={{ stroke: "var(--text)" }}
      />
      <path
        d="M11 41H37"
        strokeWidth="4"
        style={{ stroke: "var(--accent-light)" }}
      />
    </svg>
  );
}
