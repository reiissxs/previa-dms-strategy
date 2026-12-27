"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useInView, useIsoLayoutEffect, useMediaQuery, useWebGLSupport } from "@/lib/hooks";
import { RevealScope, Lines } from "@/components/ui/RevealScope";
import { Symbol } from "@/components/brand/Logo";

const SymbolScene = dynamic(() => import("@/components/three/SymbolScene"), { ssr: false });

const ITEMS = [
  { t: "Especialização", d: "Foco em barramento blindado e nas rotinas que envolvem sua montagem e manutenção." },
  { t: "Campo + documentação", d: "A execução é acompanhada por registros e documentação técnica." },
  { t: "Controle", d: "Inspeção, identificação, torque e ensaios integram o processo." },
  { t: "Proximidade", d: "Atuação próxima à equipe de obra para acompanhar necessidades e interferências." },
  { t: "Padronização", d: "Procedimentos e sequência de execução orientam a rotina de campo." },
  { t: "Qualidade", d: "A entrega considera montagem, controle e fechamento técnico." },
];

export function Differentials() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const inView = useInView(section, "150px");
  const mobile = useMediaQuery("(max-width: 1023px)");
  const webgl = useWebGLSupport();
  // monta a cena somente quando a seção se aproxima pela primeira vez
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (inView) setMounted(true);
  }, [inView]);

  useIsoLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 80%",
      end: "bottom 60%",
      onUpdate: (self) => (progress.current = self.progress),
    });
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>(".diff-item").forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 62%",
          end: "bottom 38%",
          toggleClass: { targets: item, className: "is-active" },
        });
      });
    }, el);
    return () => {
      st.kill();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={section} data-theme="dark" aria-labelledby="dif-title" className="relative overflow-clip bg-preto text-white">
      <div aria-hidden="true" className="pointer-events-none absolute left-[-10%] top-[20%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(117,44,185,0.28),transparent)]" />
      <div className="container-dms relative grid gap-8 lg:grid-cols-12">
        {/* símbolo 3D */}
        <div className="relative lg:col-span-6">
          <div ref={stage} className="relative h-[62svh] min-h-[340px] lg:sticky lg:top-0 lg:h-[100svh]">
            {webgl === "yes" && mounted ? (
              <SymbolScene progress={progress} active={inView} mobile={mobile} />
            ) : webgl === "no" ? (
              <div className="grid h-full place-items-center">
                <Symbol tone="titanium" className="w-[60%]" />
              </div>
            ) : null}
            {/* reflexo de piso */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[15%] bottom-[14%] h-px bg-[linear-gradient(90deg,transparent,rgba(168,85,247,0.6),transparent)]" />
          </div>
        </div>

        <RevealScope className="relative pb-[var(--section-y)] lg:col-span-5 lg:col-start-8 lg:pt-[var(--section-y)]">
          <p className="eyebrow mb-8 text-violeta" data-reveal="fade">Diferenciais</p>
          <h2 id="dif-title" className="headline text-[length:var(--text-h2)]">
            <Lines lines={["Precisão que faz", <span key="e" className="text-white/45">a diferença.</span>]} />
          </h2>
          <ol className="mt-16 md:mt-24">
            {ITEMS.map((it, i) => (
              <li key={it.t} className="diff-item group relative border-t border-white/10 py-8 last:border-b md:py-10">
                <span aria-hidden="true" className="diff-bar absolute left-0 top-[-1px] h-px bg-violeta" />
                <div className="flex gap-6">
                  <span className="tech-label diff-index mt-2 w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="diff-title text-[clamp(1.3rem,1rem+1vw,1.9rem)] font-semibold leading-tight tracking-[-0.025em]">{it.t}</h3>
                    <p className="diff-desc mt-3 max-w-[26rem] text-sm leading-relaxed text-white/50">{it.d}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </RevealScope>
      </div>
    </section>
  );
}
