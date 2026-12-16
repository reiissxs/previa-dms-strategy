import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Arrow({ dir = "up-right", size = 16 }: { dir?: "up-right" | "down"; size?: number }) {
  const Icon = dir === "down" ? ArrowDown : ArrowUpRight;
  return (
    <span className="arrow-swap" data-dir={dir === "down" ? "down" : "diag"} style={{ fontSize: size }} aria-hidden="true">
      <Icon strokeWidth={1.75} />
      <Icon strokeWidth={1.75} />
    </span>
  );
}
