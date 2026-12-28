"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { siteConfig } from "@/config/site";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsoLayoutEffect, useMediaQuery } from "@/lib/hooks";
import { RevealScope, Lines } from "@/components/ui/RevealScope";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { ProjectViewer } from "./ProjectViewer";

export function Works() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const mobileRail = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery("(min-width: 1024px)", true);
  const [index, setIndex] = useState(0);
  const bar = useRef<HTMLDivElement>(null);
  const setProgress = (p: number) => {
    if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
  };
  const [open, setOpen] = useState<Project | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const { scrollTo } = useSmoothScroll();

  // Carrossel horizontal controlado pelo scroll (desktop)
  useIsoLayoutEffect(() => {
    if (!desktop) return;
    const el = section.current;
    const tr = track.current;
    if (!el || !tr) return;
    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, tr.scrollWidth - window.innerWidth);
      const tween = gsap.to(tr, { x: () => -distance(), ease: "none" });
      stRef.current = ScrollTrigger.create({
        trigger: el.querySelector(".works-pin"),
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        animation: tween,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setProgress(self.progress);
          const n = Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1)));
          setIndex((v) => (v === n ? v : n));
        },
      });
    }, el);
    return () => {
      ctx.revert();
      stRef.current = null;
    };
  }, [desktop]);

  const goTo = useCallback(
    (i: number) => {
      const target = Math.max(0, Math.min(projects.length - 1, i));
      if (desktop && stRef.current) {
        const st = stRef.current;
        const y = st.start + (st.end - st.start) * (target / (projects.length - 1));
        scrollTo(y);
      } else if (mobileRail.current) {
        const card = mobileRail.current.children[target] as HTMLElement | undefined;
        card?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      }
    },
    [desktop, scrollTo],
  );

  // progresso no mobile (scroll nativo com snap)
  useEffect(() => {
    if (desktop) return;
    const rail = mobileRail.current;
    if (!rail) return;
    const onScroll = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const p = max > 0 ? rail.scrollLeft / max : 0;
      setProgress(p);
      setIndex(Math.round(p * (projects.length - 1)));
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => rail.removeEventListener("scroll", onScroll);
  }, [desktop]);

  // arraste no desktop → converte em rolagem vertical
  const drag = useRef<{ x: number; y0: number; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (!desktop || e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, y0: window.scrollY, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const st = stRef.current;
    const tr = track.current;
    if (!d || !st || !tr) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    const ratio = (st.end - st.start) / Math.max(1, tr.scrollWidth - window.innerWidth);
    window.scrollTo(0, d.y0 - dx * ratio * 1.4);
  };
  const endDrag = () => {
    setTimeout(() => (drag.current = null), 0);
  };

  const renderCard = (p: Project, i: number) => (
    <article key={p.id} className="group relative w-[84vw] shrink-0 snap-start sm:w-[70vw] lg:w-[min(62vw,980px)]">
      <button
        type="button"
        onClick={() => !drag.current?.moved && setOpen(p)}
        className="block w-full text-left"
      >
        <span className="sr-only">Ver detalhes da obra: </span>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-preto lg:aspect-[16/10]">
          <Image
            src={p.cover.src}
            alt={p.cover.alt}
            fill
            sizes="(max-width: 1024px) 84vw, 62vw"
            draggable={false}
            style={p.cover.position ? { objectPosition: p.cover.position } : undefined}
            className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.045]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,11,0.0)_45%,rgba(8,7,11,0.8))]" />
          {p.illustrative && (
            <span className="tech-label absolute left-4 top-4 rounded-full bg-black/35 px-3 py-1.5 text-white/80 backdrop-blur-sm md:left-6 md:top-6">
              Imagem ilustrativa
            </span>
          )}
          <span className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all duration-500 group-hover:rotate-90 group-hover:bg-roxo md:right-6 md:top-6">
            <Plus size={18} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 text-white md:inset-x-6 md:bottom-6">
            <div>
              <p className="tech-label mb-3 text-white/60">
                {String(i + 1).padStart(2, "0")} — {p.service}
              </p>
              <h3 className="text-[clamp(1.4rem,1rem+1.6vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{p.title}</h3>
            </div>
            <span className="tech-label hidden text-white/60 sm:block">{p.location}</span>
          </div>
        </div>
      </button>
    </article>
  );

  return (
    <section id="obras" ref={section} data-theme="light" aria-labelledby="obras-title" className="relative bg-branco">
      <RevealScope className="container-dms pb-12 pt-[var(--section-y)] md:pb-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-8 text-roxo" data-reveal="fade">Obras e projetos</p>
            <h2 id="obras-title" className="headline text-[length:var(--text-h2)] text-grafite">
              <Lines lines={["Nossa engenharia", <span key="c" className="text-grafite/50">em campo.</span>]} />
            </h2>
          </div>
          <p className="max-w-[26rem] text-sm leading-relaxed text-grafite/60" data-reveal="fade">
            Registros de trabalhos executados pela DMS Strategy em campo. Imagens apresentadas sem atribuição de obra quando não confirmada.
          </p>
        </div>
      </RevealScope>

      <div className="works-pin relative lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden">
        {/* Desktop: trilho horizontal */}
        {desktop ? (
          <div
            ref={track}
            className="flex w-max cursor-grab select-none gap-[clamp(1rem,2vw,2rem)] pl-[var(--gutter)] pr-[var(--gutter)] active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
          >
            {projects.map((p, i) => renderCard(p, i))}
            {/* fechamento do trilho */}
            <div className="flex w-[28vw] shrink-0 flex-col justify-end pb-6">
              <p className="tech-label mb-4 text-grafite/60">Próxima obra</p>
              <p className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-grafite">
                Seu projeto <br /> pode ser o próximo.
              </p>
              <a href="#contato" className="link-line mt-6 self-start text-sm font-medium text-roxo">
                Solicitar orçamento ↗
              </a>
            </div>
          </div>
        ) : (
          <div ref={mobileRail} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-[var(--gutter)] px-[var(--gutter)] pb-2">
            {projects.map((p, i) => renderCard(p, i))}
          </div>
        )}

        {/* Controles + progresso */}
        <div className="container-dms mt-8 flex items-center gap-6 pb-[var(--section-y)] lg:absolute lg:inset-x-0 lg:bottom-8 lg:mt-0 lg:pb-0">
          <span className="tech-label w-16 text-grafite/60">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <div className="relative h-px flex-1 bg-grafite/10" aria-hidden="true">
            <div ref={bar} className="absolute inset-y-0 left-0 w-full origin-left bg-roxo" style={{ transform: "scaleX(0.04)" }} />
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Obra anterior" className="grid size-11 place-items-center rounded-full border border-grafite/15 text-grafite transition-colors hover:border-grafite hover:bg-grafite hover:text-white disabled:opacity-30">
              <ArrowLeft size={18} strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => goTo(index + 1)} disabled={index === projects.length - 1} aria-label="Próxima obra" className="grid size-11 place-items-center rounded-full border border-grafite/15 text-grafite transition-colors hover:border-grafite hover:bg-grafite hover:text-white disabled:opacity-30">
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Histórico */}
      <RevealScope className="container-dms pb-[var(--section-y)] lg:pt-[calc(var(--section-y)*0.6)]">
        <div className="grid gap-10 border-t border-grafite/10 pt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-6 text-roxo" data-reveal="fade">Histórico</p>
            <h3 className="text-[clamp(1.7rem,1.1rem+1.8vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-grafite" data-reveal="fade">
              Obras e frentes no histórico da DMS.
            </h3>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 sm:gap-x-8 lg:col-span-7 lg:col-start-6" data-reveal="stagger">
            {siteConfig.workHistory.map((w, i) => (
              <li key={w} className="flex min-w-0 items-baseline gap-2 border-b border-grafite/10 py-3 sm:gap-4 md:py-4">
                <span className="tech-label w-5 shrink-0 text-[0.6rem] text-roxo sm:w-6 sm:text-xs">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 text-[0.95rem] font-medium leading-snug tracking-[-0.01em] text-grafite sm:text-lg md:text-xl">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </RevealScope>

      <ProjectViewer project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
