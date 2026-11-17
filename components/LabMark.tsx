type Props = {
  size?: number;
  title?: string;
};

/**
 * The lab mark: a G whose ring carries one measured arc in eucalyptus. Drawn on
 * a 48-unit grid; the ring does the work, so it stays legible at 16px.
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
        d="M35.93 15.68A14.5 14.5 0 1 0 38.5 24L26.2 24"
        strokeWidth="3.8"
        style={{ stroke: "var(--text)" }}
      />
      <path
        d="M10.37 19.04A14.5 14.5 0 0 1 19.04 10.37"
        strokeWidth="3.8"
        style={{ stroke: "var(--accent-light)" }}
      />
    </svg>
  );
}
