"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIdleReady, useInView, useIsoLayoutEffect, useMediaQuery, useWebGLSupport } from "@/lib/hooks";
import { story } from "@/lib/story";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

const BuswayScene = dynamic(() => import("@/components/three/BuswayScene"), { ssr: false });

const STEPS = ["Apresentação", "Estrutura", "Vista explodida", "Energia", "Recomposição"];
const STEP_STARTS = [0, 0.2, 0.42, 0.66, 0.86];

export function HeroExperience() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const mobile = useMediaQuery("(max-width: 767px)");
  const webgl = useWebGLSupport();
  const inView = useInView(section, "100px");
  const idle = useIdleReady();
  const [sceneReady, setSceneReady] = useState(false);
  const [step, setStep] = useState(0);
  const [skipVisible, setSkipVisible] = useState(false);
  const { scrollTo } = useSmoothScroll();

  // Entrada da primeira dobra (após a abertura)
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = () => {
      if (reduce) return;
      const q = gsap.utils.selector(el);
      gsap.fromTo(q(".hero-in .line-inner"), { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.08 });
      gsap.fromTo(q(".hero-fade"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.35 });
    };
    if (document.documentElement.classList.contains("intro-done")) run();
    else window.addEventListener("dms:intro-done", run, { once: true });
    return () => window.removeEventListener("dms:intro-done", run);
  }, []);

  // Linha do tempo controlada pelo scroll
  useIsoLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({ defaults: { ease: "none" } });
      // Duração total = 1 → as posições equivalem ao progresso
      tl.to(q(".story-dark"), { opacity: 1, duration: 0.12, ease: "power1.inOut" }, 0.04)
        .to(q(".hero-copy"), { opacity: 0, y: -70, duration: 0.1, ease: "power2.in" }, 0.02)
        .to(q(".scroll-cue"), { opacity: 0, duration: 0.03 }, 0)
        .fromTo(q(".s2 .line-inner"), { yPercent: 110 }, { yPercent: 0, duration: 0.05, stagger: 0.01, ease: "power3.out" }, 0.21)
        .fromTo(q(".s2 .s-fade"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.04 }, 0.25)
        .to(q(".s2"), { opacity: 0, y: -40, duration: 0.04, ease: "power2.in" }, 0.37)
        .fromTo(q(".s3 .line-inner"), { yPercent: 110 }, { yPercent: 0, duration: 0.05, stagger: 0.01, ease: "power3.out" }, 0.46)
        .fromTo(q(".s3 .s-fade"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.04 }, 0.5)
        .to(q(".s3"), { opacity: 0, y: -40, duration: 0.04, ease: "power2.in" }, 0.645)
        .fromTo(q(".s4 .line-inner"), { yPercent: 110 }, { yPercent: 0, duration: 0.05, stagger: 0.012, ease: "power3.out" }, 0.68)
        .fromTo(q(".s4 .s-fade"), { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0.73)
        .to(q(".s4"), { opacity: 0, y: -40, duration: 0.04, ease: "power2.in" }, 0.84)
        .to(q(".story-dark"), { opacity: 0, duration: 0.1, ease: "power1.inOut" }, 0.89)
        .fromTo(q(".s5 .line-inner"), { yPercent: 110 }, { yPercent: 0, duration: 0.05, stagger: 0.012, ease: "power3.out" }, 0.9)
        .fromTo(q(".story-rail"), { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0.1)
        .to(q(".story-rail"), { opacity: 0, duration: 0.03 }, 0.94)
        .to({}, { duration: 0.0001 }, 1);

      el.classList.add("story-ready");
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        animation: tl,
        onUpdate: (self) => {
          const p = self.progress;
          story.progress = p;
          el.dataset.theme = p > 0.09 && p < 0.92 ? "dark" : "light";
          let s = 0;
          STEP_STARTS.forEach((v, i) => {
            if (p >= v) s = i;
          });
          setStep((prev) => (prev === s ? prev : s));
          setSkipVisible(p > 0.015 && p < 0.88);
          el.style.setProperty("--story-p", p.toFixed(4));
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const skip = () => {
    const next = document.getElementById("empresa");
    if (next) scrollTo(next);
  };

  const show3D = webgl === "yes" && idle;

  return (
    <section
      id="inicio"
      ref={section}
      data-theme="light"
      aria-label="Início — DMS Strategy, especialistas em barramento blindado"
      className="story-track relative"
    >
      <div ref={stage} className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Fundos: gelo → grafite → gelo */}
        <div aria-hidden="true" className="absolute inset-0 bg-gelo">
          <div className="absolute -left-[10%] top-[-20%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.14),transparent)]" />
          <div className="absolute bottom-[-25%] right-[-10%] h-[90%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(117,44,185,0.16),transparent)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgba(255,255,255,0.7),transparent)]" />
        </div>
        <div aria-hidden="true" className="story-dark absolute inset-0 bg-grafite opacity-0">
          <div className="absolute left-1/2 top-[58%] h-[80%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(117,44,185,0.32),transparent)]" />
          <div className="tech-grid absolute inset-0 opacity-60" />
        </div>

        {/* Pôster estático: só aparece sem JavaScript ou sem WebGL (com JS, o 3D entra com fade) */}
        <div
          aria-hidden={webgl !== "no"}
          className={`hero-poster pointer-events-none absolute inset-0 ${webgl === "no" ? "is-fallback" : ""}`}
        >
          <div className="absolute bottom-[4%] left-1/2 w-[118%] -translate-x-1/2 md:bottom-auto md:left-auto md:right-[-4%] md:top-1/2 md:w-[66%] md:translate-x-0 md:-translate-y-1/2">
            <Image
              src="/images/hero-busway-v2.png"
              alt="Ilustração de barramento blindado em alumínio com condutores de cobre"
              width={1033}
              height={614}
              sizes="(max-width: 767px) 118vw, 66vw"
              className="h-auto w-full"
            />
          </div>
        </div>

        {/* Cena 3D persistente */}
        {show3D && (
          <div className={`absolute inset-0 transition-opacity duration-700 ${sceneReady ? "opacity-100" : "opacity-0"}`}>
            <BuswayScene mobile={mobile} active={inView} onReady={() => setSceneReady(true)} />
          </div>
        )}

        {/* ── Etapa 00 — Hero ── */}
        <div className="hero-copy pointer-events-none absolute inset-0 z-10">
          <div className="container-dms flex h-full flex-col justify-start pt-[calc(var(--header-h)+3.5vh)] md:justify-center md:pt-[var(--header-h)]">
            <div className="pointer-events-auto max-w-[640px] md:w-[60%] md:max-w-[720px] lg:w-[50%]">
              <p className="hero-fade eyebrow mb-5 flex items-center gap-3 text-roxo max-md:text-[0.625rem] max-md:tracking-[0.2em] md:mb-8">
                <span className="inline-block h-px w-8 bg-roxo" />
                Engenharia elétrica especializada
              </p>
              <h1 className="hero-in headline text-[length:var(--text-display)] text-grafite">
                <span className="line-mask">
                  <span className="line-inner">Especialistas em</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner text-roxo">barramento</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner text-roxo">blindado.</span>
                </span>
              </h1>
              <p className="hero-fade mt-5 max-w-[30rem] text-[length:var(--text-lead)] leading-relaxed text-grafite/70 max-md:text-[0.95rem] md:mt-8">
                Da instalação ao comissionamento, a DMS Strategy atua na execução e manutenção de sistemas de distribuição elétrica.
              </p>
              <div className="hero-fade mt-7 flex flex-wrap gap-3 md:mt-10">
                <Button href="#contato">
                  Solicitar orçamento <Arrow />
                </Button>
                <Button href="#solucoes" variant="ghost" className="hidden xs:inline-flex">
                  Conheça nossas soluções <Arrow dir="down" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Indicador de scroll */}
        <div className="scroll-cue pointer-events-none absolute bottom-6 left-[var(--gutter)] z-10 hidden items-center gap-4 md:flex">
          <span className="relative block h-12 w-px overflow-hidden bg-grafite/15">
            <span className="scroll-cue-dot absolute left-0 top-0 block h-4 w-px bg-roxo" />
          </span>
          <span className="tech-label text-grafite/60">Role para explorar</span>
        </div>

        {/* ── Etapa 02 — Estrutura ── */}
        <div className="s2 pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+5vh)] z-10 text-white md:top-auto md:bottom-[12vh]">
          <div className="container-dms">
            <p className="s-fade tech-label mb-4 text-violeta">02 — Estrutura</p>
            <h2 className="headline text-[length:var(--text-h2)]">
              <span className="line-mask"><span className="line-inner">Precisão em</span></span>
              <span className="line-mask"><span className="line-inner">cada detalhe.</span></span>
            </h2>
          </div>
        </div>

        {/* ── Etapa 03 — Vista explodida ── */}
        <div className="s3 pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+4vh)] z-10 text-white">
          {/* fundo para leitura no mobile (o equipamento fica abaixo do texto) */}
          <div aria-hidden="true" className="s-fade absolute inset-x-0 -top-[30vh] bottom-[-8vh] -z-10 opacity-0 bg-[linear-gradient(180deg,rgba(15,12,19,0.96)_60%,rgba(15,12,19,0))] md:hidden" />
          <div className="container-dms flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="s-fade tech-label mb-4 text-violeta">03 — Vista explodida</p>
              <h2 className="headline text-[length:var(--text-h3)] md:text-[clamp(2rem,1.2rem+2.2vw,3.4rem)]">
                <span className="line-mask"><span className="line-inner">Organização, precisão</span></span>
                <span className="line-mask"><span className="line-inner">e controle.</span></span>
              </h2>
            </div>
            <p className="s-fade max-w-[22rem] text-sm leading-relaxed text-white/80 md:text-right md:text-xs md:text-white/70">
              Representação ilustrativa dos componentes de um barramento blindado. Não constitui projeto executivo nem especificação de fabricante.
            </p>
          </div>
          {/* lista para leitores de tela e mobile */}
          <ol className="s-fade container-dms mt-6 grid grid-cols-2 gap-x-6 gap-y-2 md:hidden">
            {["Estrutura metálica", "Condutores de cobre", "Isolamento", "Elementos de fixação"].map((t, i) => (
              <li key={t} className="tech-label flex gap-2 text-white">
                <span className="text-violeta">0{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>

        {/* ── Etapa 04 — Energia ── */}
        <div className="s4 pointer-events-none absolute inset-x-0 bottom-[12vh] z-10 text-white">
          <div className="container-dms md:flex md:justify-end">
            <div className="md:text-right">
              <p className="s-fade tech-label mb-4 text-violeta">04 — Energia</p>
              <h2 className="headline text-[length:var(--text-h2)]">
                <span className="line-mask"><span className="line-inner">Conectando energia.</span></span>
                <span className="line-mask"><span className="line-inner text-white/55">Movimentando projetos.</span></span>
              </h2>
            </div>
          </div>
        </div>

        {/* ── Etapa 05 — Recomposição ── */}
        <div className="s5 pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+6vh)] z-10 text-grafite">
          <div className="container-dms text-center">
            <p className="headline text-[length:var(--text-h3)]">
              <span className="line-mask"><span className="line-inner">Do início à entrega.</span></span>
            </p>
          </div>
        </div>

        {/* Trilho de progresso */}
        <div className="story-rail pointer-events-none absolute right-[var(--gutter)] top-1/2 z-10 hidden -translate-y-1/2 lg:block" aria-hidden="true">
          <ol className="flex flex-col gap-4">
            {STEPS.map((s, i) => (
              <li key={s} className={`flex items-center justify-end gap-3 transition-all duration-500 ${step === i ? "opacity-100" : "opacity-35"}`}>
                <span className={`tech-label transition-all duration-500 ${step === i ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"} story-rail-text`}>{s}</span>
                <span className="tech-label story-rail-text w-5 text-right">{String(i + 1).padStart(2, "0")}</span>
                <span className={`block h-px transition-all duration-500 ${step === i ? "w-8 bg-violeta" : "w-3 bg-current"}`} />
              </li>
            ))}
          </ol>
        </div>

        {/* Pular apresentação */}
        <button
          type="button"
          onClick={skip}
          className={`absolute bottom-6 right-[var(--gutter)] z-20 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-xs font-medium tracking-wide text-white/75 backdrop-blur-sm transition-all duration-500 hover:bg-white/15 hover:text-white ${skipVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
          tabIndex={skipVisible ? 0 : -1}
        >
          Pular apresentação <Arrow dir="down" size={14} />
        </button>

        {/* Barra de progresso inferior */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-px bg-white/0">
          <div className="story-progress h-full origin-left bg-violeta" style={{ transform: "scaleX(var(--story-p, 0))" }} />
        </div>
      </div>
    </section>
  );
}
