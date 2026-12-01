type Props = {
  size?: number;
  title?: string;
};

/**
 * The lab mark: a woven R, one ribbon with a single crossing, the leg
 * in eucalyptus. Drawn on a 48-unit grid. Reads from about 32px; the favicon
 * uses the simpler brand/mark-r3.svg.
 */
export default function LabMark({ size = 26, title }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M16.34 11.81A2.5 2.5 0 0 1 18.47 8L24.5 8A9.5 9.5 0 0 1 24.5 27L18.5 27A3.5 3.5 0 0 0 15 30.5L15 40.5M22.59 21.97L16.34 11.81"
        strokeWidth="3"
        style={{ stroke: "var(--text)" }}
      />
      <path
        d="M34 40.5L28.44 31.47"
        strokeWidth="3"
        style={{ stroke: "var(--accent-light)" }}
      />
    </svg>
  );
}
