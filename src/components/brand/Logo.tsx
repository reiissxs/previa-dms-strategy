import { BRAND_PATHS as P } from "./paths";

type Props = {
  tone?: "dark" | "light";
  className?: string;
  /** Exibe a palavra STRATEGY */
  full?: boolean;
  title?: string;
};

/** Logotipo DMS Strategy em SVG vetorial. */
export function Logo({ tone = "dark", className, full = true, title = "DMS Strategy" }: Props) {
  const ink = tone === "dark" ? "var(--color-grafite)" : "#fff";
  return (
    <svg viewBox={full ? "0 0 618 212" : "0 0 618 150"} className={className} role="img" aria-label={title}>
      <title>{title}</title>
      <path fill={ink} d={P.D} style={{ transition: "fill .4s" }} />
      <path fill={ink} d={P.M} style={{ transition: "fill .4s" }} />
      <path fill="var(--color-roxo)" d={P.T} />
      <path fill={ink} d={P.S} style={{ transition: "fill .4s" }} />
      {full && <path fill={tone === "dark" ? "var(--color-roxo)" : "#9a5ae0"} d={P.STRATEGY} />}
    </svg>
  );
}

/** Símbolo M com triângulo violeta. */
export function Symbol({ tone = "dark", className, title }: { tone?: "dark" | "light" | "titanium"; className?: string; title?: string }) {
  const ink = tone === "dark" ? "var(--color-grafite)" : tone === "light" ? "#fff" : "var(--color-titanio)";
  return (
    <svg viewBox="204 0 225 150" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {title && <title>{title}</title>}
      <path fill={ink} d={P.M} />
      <path fill="var(--color-roxo)" d={P.T} />
    </svg>
  );
}
