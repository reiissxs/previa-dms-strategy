"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/hooks";

/**
 * Aplica animações de revelação aos filhos marcados com data-reveal:
 *  - "lines": .line-inner sobem de dentro de máscaras (stagger)
 *  - "fade":  opacidade + deslocamento
 *  - "clip":  revelação de imagem por clip-path
 *  - "grow":  linha que cresce horizontalmente com o scroll
 *  - "stagger": filhos diretos entram em sequência
 * data-parallax="0.15" aplica parallax proporcional.
 */
export function RevealScope({
  as: Tag = "div",
  className,
  children,
  ...rest
}: { as?: React.ElementType; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        const lines = el.querySelectorAll(".line-inner");
        gsap.set(lines, { yPercent: 110 });
        gsap.to(lines, {
          yPercent: 0,
          duration: 1.05,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
      root.querySelectorAll<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });
      root.querySelectorAll<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
        gsap.fromTo(
          el.children,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
      root.querySelectorAll<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
        const img = el.querySelector("img");
        gsap.fromTo(
          el,
          { clipPath: "inset(18% 12% 18% 12% round 4px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 4px)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
        if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      });
      root.querySelectorAll<HTMLElement>('[data-reveal="grow"]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", transformOrigin: "left center", scrollTrigger: { trigger: el, start: "top 92%", end: "top 45%", scrub: true } },
        );
      });
      root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax || 0.12);
        gsap.fromTo(
          el,
          { yPercent: -amt * 50 },
          { yPercent: amt * 50, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}

/** Título dividido em linhas explícitas, cada uma com máscara. */
export function Lines({ lines, className }: { lines: React.ReactNode[]; className?: string }) {
  return (
    <span data-reveal="lines" className={className}>
      {lines.map((l, i) => (
        <span className="line-mask" key={i}>
          <span className="line-inner">{l}</span>
        </span>
      ))}
    </span>
  );
}
