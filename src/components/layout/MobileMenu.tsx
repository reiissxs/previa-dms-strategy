"use client";
import { useEffect, useRef } from "react";
import { siteConfig, getDirectContactHref, directContactLabel } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Arrow } from "@/components/ui/Arrow";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function MobileMenu({ open, onClose, active }: { open: boolean; onClose: () => void; active: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const l = lenis();
    if (open) {
      l?.stop();
      document.documentElement.style.overflow = "hidden";
      const first = panel.current?.querySelector<HTMLElement>("a");
      setTimeout(() => first?.focus({ preventScroll: true }), 350);
    } else {
      l?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a, button");
        const firstEl = f[0];
        const lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, lenis]);

  return (
    <div
      id="mobile-menu"
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open}
      className="fixed inset-0 z-40 bg-grafite text-white lg:hidden"
      style={{
        clipPath: open ? "circle(150% at calc(100% - 44px) 44px)" : "circle(0% at calc(100% - 44px) 44px)",
        transition: "clip-path 0.9s cubic-bezier(0.76,0,0.24,1)",
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/3 size-[520px] rounded-full bg-roxo/25 blur-[120px]" />
      <div className="container-dms relative flex h-full flex-col pb-10 pt-[110px]">
        <nav aria-label="Menu móvel" className="flex-1">
          <ul className="flex flex-col">
            {siteConfig.nav.map((item, i) => (
              <li key={item.id} className="overflow-hidden border-b border-white/10">
                <a
                  href={item.href}
                  onClick={onClose}
                  className="flex items-baseline gap-5 py-4 text-[clamp(2.2rem,9vw,3.6rem)] font-semibold leading-none tracking-[-0.04em]"
                  style={{
                    transform: open ? "none" : "translateY(110%)",
                    transition: `transform 0.9s cubic-bezier(0.16,1,0.3,1) ${open ? 0.25 + i * 0.06 : 0}s`,
                  }}
                >
                  <span className="tech-label text-violeta">{String(i + 1).padStart(2, "0")}</span>
                  <span className={active === item.id ? "text-white" : "text-white/70"}>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div
          className="flex flex-col gap-4"
          style={{ opacity: open ? 1 : 0, transition: `opacity .6s ease ${open ? 0.6 : 0}s` }}
        >
          <a href="#contato" onClick={onClose} className="btn btn-primary btn-on-dark w-full">
            Solicitar orçamento <Arrow />
          </a>
          <div className="flex items-center justify-between text-sm text-white/60">
            <a href={siteConfig.social.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
              <InstagramIcon /> {siteConfig.social.instagram.handle}
            </a>
            {directContactLabel === "WhatsApp" && (
              <a href={getDirectContactHref()} target="_blank" rel="noopener noreferrer" className="min-h-11 content-center hover:text-white">
                WhatsApp ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
