"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { siteConfig } from "@/config/site";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [active, setActive] = useState("inicio");
  const [open, setOpen] = useState(false);
  const ticking = useRef(false);

  const evaluate = useCallback(() => {
    ticking.current = false;
    const y = window.scrollY;
    setScrolled(y > 24);
    // tema da seção sob o header
    const probe = document.elementsFromPoint(window.innerWidth / 2, 36);
    const themed = probe.map((n) => (n as HTMLElement).closest?.("[data-theme]")).find(Boolean) as HTMLElement | undefined;
    if (themed) setTheme((themed.dataset.theme as "light" | "dark") ?? "light");
    // seção ativa
    const mid = window.innerHeight * 0.4;
    let current = "inicio";
    for (const item of siteConfig.nav) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= mid) current = item.id;
    }
    setActive(current);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(evaluate);
      }
    };
    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // o tema da experiência 3D muda sem rolagem nativa em alguns casos
    const mo = new MutationObserver(onScroll);
    document.querySelectorAll("[data-theme]").forEach((n) => mo.observe(n, { attributes: true, attributeFilter: ["data-theme"] }));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mo.disconnect();
    };
  }, [evaluate]);

  const dark = theme === "dark" && !open;
  const onDark = dark || open;

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-[var(--ease-out-expo)]"
        style={{ paddingTop: scrolled ? 10 : 18 }}
        data-header
      >
        <div className="container-dms">
          <div
            className={[
              "relative flex items-center justify-between gap-6 rounded-2xl px-3 transition-all duration-500 ease-[var(--ease-out-expo)] md:px-5",
              scrolled ? "h-[60px]" : "h-[68px] md:h-[76px]",
              scrolled && !open
                ? dark
                  ? "border border-white/10 bg-[rgba(15,12,19,0.6)] shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md"
                  : "border border-black/[0.06] bg-[rgba(243,240,248,0.72)] shadow-[0_10px_40px_-24px_rgba(15,12,19,0.35)] backdrop-blur-md"
                : "border border-transparent",
            ].join(" ")}
          >
            <a href="#inicio" className="relative z-10 shrink-0 rounded-md" aria-label="DMS Strategy — início">
              <Logo tone={dark || open ? "light" : "dark"} className="h-[30px] w-auto md:h-[34px]" />
            </a>

            <nav aria-label="Principal" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
              <ul className="flex items-center gap-9">
                {siteConfig.nav.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        className={[
                          "link-line relative inline-flex items-center py-2 text-[0.86rem] font-medium tracking-[-0.005em] transition-colors duration-300",
                          dark
                            ? isActive ? "text-white" : "text-white/60 hover:text-white"
                            : isActive ? "text-grafite" : "text-grafite/60 hover:text-grafite",
                        ].join(" ")}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-3 top-1/2 size-1 -translate-y-1/2 rounded-full bg-violeta transition-all duration-300 ${isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                        />
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="relative z-10 flex items-center gap-2">
              <Button href="#contato" size="sm" variant={onDark ? "primary-dark" : "primary"} className="hidden sm:inline-flex">
                Solicitar orçamento <Arrow />
              </Button>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Fechar menu" : "Abrir menu"}
                className={`group relative grid size-11 place-items-center rounded-full transition-colors lg:hidden ${dark || open ? "text-white hover:bg-white/10" : "text-grafite hover:bg-black/5"}`}
              >
                <span className="relative block h-3 w-6">
                  <span className={`absolute left-0 block h-[1.5px] w-6 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                  <span className={`absolute left-0 block h-[1.5px] bg-current transition-all duration-500 ease-[var(--ease-out-expo)] ${open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} active={active} />
    </>
  );
}
