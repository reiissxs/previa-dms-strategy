"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Project } from "@/content/projects";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";

export function ProjectViewer({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [shown, setShown] = useState<Project | null>(project);
  const [visible, setVisible] = useState(false);
  const [slide, setSlide] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touch = useRef<number | null>(null);
  const { lenis } = useSmoothScroll();

  // monta/desmonta com transição
  useEffect(() => {
    if (project) {
      lastFocus.current = document.activeElement as HTMLElement;
      setShown(project);
      setSlide(0);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      lenis()?.stop();
      document.documentElement.style.overflow = "hidden";
      setTimeout(() => closeBtn.current?.focus(), 400);
    } else if (shown) {
      setVisible(false);
      lenis()?.start();
      document.documentElement.style.overflow = "";
      const t = setTimeout(() => setShown(null), 700);
      lastFocus.current?.focus({ preventScroll: true });
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  const count = shown?.gallery.length ?? 0;
  const go = (d: number) => setSlide((s) => (s + d + count) % count);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project, count]);

  if (!shown) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      className="fixed inset-0 z-[60] bg-preto text-white"
      style={{
        clipPath: visible ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
        transition: "clip-path 0.8s cubic-bezier(0.76,0,0.24,1)",
      }}
    >
      <div className="grid h-full grid-rows-[1fr_auto] lg:grid-cols-[1fr_420px] lg:grid-rows-1">
        {/* galeria */}
        <div
          className="relative overflow-hidden"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          {shown.gallery.map((g, i) => (
            <div
              key={g.src + i}
              className="absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-[var(--ease-out-expo)]"
              style={{ opacity: i === slide ? 1 : 0, transform: i === slide ? "scale(1)" : "scale(1.06)" }}
              aria-hidden={i !== slide}
            >
              <Image src={g.src} alt={g.alt} fill sizes="(max-width:1024px) 100vw, 70vw" className={shown.illustrative ? "object-cover" : "object-contain"} />
            </div>
          ))}
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,11,0.5),transparent_30%,transparent_70%,rgba(8,7,11,0.6))]" />
          <div className="absolute inset-x-5 bottom-5 flex items-center justify-between md:inset-x-8 md:bottom-8">
            <span className="tech-label text-white/70" aria-live="polite">
              {String(slide + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Imagem anterior" className="grid size-12 place-items-center rounded-full border border-white/20 bg-black/20 backdrop-blur-sm transition-colors hover:bg-white hover:text-grafite">
                <ArrowLeft size={18} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Próxima imagem" className="grid size-12 place-items-center rounded-full border border-white/20 bg-black/20 backdrop-blur-sm transition-colors hover:bg-white hover:text-grafite">
                <ArrowRight size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* informações */}
        <aside className="relative flex max-h-[48svh] flex-col overflow-y-auto border-t border-white/10 bg-grafite p-6 md:p-10 lg:max-h-none lg:border-l lg:border-t-0">
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="absolute right-4 top-4 grid size-12 place-items-center rounded-full border border-white/15 transition-all duration-300 hover:rotate-90 hover:bg-white hover:text-grafite md:right-6 md:top-6"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
          <p className="tech-label mb-6 text-violeta">{shown.service}</p>
          <h2 id="viewer-title" className="pr-14 text-[clamp(1.8rem,1.2rem+2vw,2.8rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {shown.title}
          </h2>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-white/10 py-6 text-sm">
            <div>
              <dt className="tech-label mb-2 text-white/55">Localização</dt>
              <dd className="text-white/85">{shown.location}</dd>
            </div>
            <div>
              <dt className="tech-label mb-2 text-white/55">Serviço</dt>
              <dd className="text-white/85">{shown.service}</dd>
            </div>
          </dl>
          <p className="mt-6 leading-relaxed text-white/65">{shown.summary}</p>
          {shown.illustrative && (
            <p className="mt-6 rounded-md border border-white/10 p-4 text-xs leading-relaxed text-white/45">
              Imagens ilustrativas (renderizações 3D) de uma aplicação típica. Não se trata de obra executada pela DMS Strategy.
            </p>
          )}
          <div className="mt-auto pt-10">
            <Button href="#contato" variant="primary-dark" onClick={onClose} className="w-full">
              Solicitar orçamento <Arrow />
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
