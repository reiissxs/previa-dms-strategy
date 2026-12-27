"use client";
import Image from "next/image";
import { useId, useState } from "react";
import { solutions } from "@/content/solutions";
import { RevealScope, Lines } from "@/components/ui/RevealScope";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";

export function Solutions() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const current = solutions[active];

  return (
    <section id="solucoes" data-theme="dark" aria-labelledby="solucoes-title" className="relative overflow-clip bg-grafite text-white">
      {/* iluminação ambiente que acompanha o serviço ativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-15%] top-[10%] h-[80%] w-[70%] rounded-full blur-[40px] transition-[background] duration-1000"
        style={{ background: `radial-gradient(closest-side, ${current.glow}, transparent)` }}
      />
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-40" />

      <RevealScope className="container-dms relative py-[var(--section-y)]">
        <div className="mb-16 flex flex-col gap-8 md:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-8 text-violeta" data-reveal="fade">Soluções</p>
            <h2 id="solucoes-title" className="headline text-[length:var(--text-h2)]">
              <Lines lines={["Soluções especializadas.", <span key="b" className="text-white/45">Do início à entrega.</span>]} />
            </h2>
          </div>
          <p className="max-w-[24rem] text-sm leading-relaxed text-white/55 lg:text-right" data-reveal="fade">
            Atuação especializada em barramento blindado, do recebimento e conferência à documentação de entrega.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Lista editorial */}
          <ul className="min-w-0 lg:col-span-6" data-reveal="stagger">
            {solutions.map((s, i) => {
              const isActive = i === active;
              const panelId = `${uid}-panel-${s.id}`;
              return (
                <li key={s.id} className="relative border-t border-white/10 last:border-b">
                  {/* linha violeta animada */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[-1px] h-px bg-violeta transition-all duration-700 ease-[var(--ease-out-expo)]"
                    style={{ width: isActive ? "100%" : "0%" }}
                  />
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => setActive(i)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                      onFocus={() => setActive(i)}
                      className="group flex w-full items-center gap-4 py-5 text-left md:gap-8 md:py-6"
                    >
                      <span className={`tech-label w-8 shrink-0 transition-colors duration-500 ${isActive ? "text-violeta" : "text-white/55"}`}>{s.index}</span>
                      <span
                        className={`min-w-0 flex-1 text-[clamp(1.6rem,0.9rem+2.6vw,3.3rem)] font-semibold leading-none tracking-[-0.045em] transition-all duration-500 ease-[var(--ease-out-expo)] ${
                          isActive ? "translate-x-0 text-white" : "text-white/40 group-hover:translate-x-2 group-hover:text-white/70"
                        }`}
                      >
                        {s.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${isActive ? "rotate-0 border-violeta bg-roxo text-white" : "-rotate-45 border-white/15 text-white/55"}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 7h8M7 3l4 4-4 4" /></svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-label={s.title}
                    className="grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)]"
                    style={{ gridTemplateRows: isActive ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden" inert={!isActive}>
                      <div className="pb-9 pl-12 md:pl-16">
                        {/* imagem integrada (mobile/tablet) */}
                        <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-[4px] lg:hidden">
                          <Image src={s.image.src} alt={s.image.alt} fill sizes="100vw" className="object-cover" style={s.image.position ? { objectPosition: s.image.position } : undefined} />
                          <span className="tech-label absolute bottom-3 left-3 text-white/70">{s.illustrative ? "Imagem ilustrativa" : "Registro de obra"}</span>
                        </div>
                        <p className="max-w-[30rem] text-[length:var(--text-lead)] leading-relaxed text-white/70">{s.description}</p>
                        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                          {s.points.map((pt) => (
                            <li key={pt} className="tech-label flex items-center gap-2 text-white/50">
                              <span className="block size-1 rounded-full bg-violeta" aria-hidden="true" />
                              {pt}
                            </li>
                          ))}
                        </ul>
          <p className="text-sm leading-relaxed text-white/55 lg:col-span-6 lg:row-start-2" data-reveal="fade">
            Atuação especializada em barramento blindado. Execução civil não faz parte do escopo da DMS.
          </p>
                        <div className="mt-8">
                          <Button href="#contato" variant="primary-dark" size="sm" data-service={s.id} onClick={() => window.dispatchEvent(new CustomEvent("dms:service", { detail: s.title }))}>
                            Solicitar orçamento <Arrow />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Área visual dinâmica (desktop) */}
          <div className="relative hidden lg:col-span-5 lg:col-start-8 lg:block">
            <div className="sticky top-[calc(var(--header-h)+40px)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-preto">
                {solutions.map((s, i) => (
                  <div
                    key={s.id}
                    aria-hidden={i !== active}
                    className="absolute inset-0 transition-[clip-path,opacity,transform] duration-[1100ms] ease-[var(--ease-in-out-quart)]"
                    style={{
                      clipPath: i === active ? "inset(0 0 0 0)" : i < active ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)",
                      zIndex: i === active ? 2 : 1,
                    }}
                  >
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      fill
                      sizes="40vw"
                      className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-out-expo)]"
                      style={{ transform: i === active ? "scale(1)" : "scale(1.12)", objectPosition: s.image.position }}
                    />
                  </div>
                ))}
                <div aria-hidden="true" className="absolute inset-0 z-[3] bg-[linear-gradient(180deg,rgba(8,7,11,0.1),transparent_40%,rgba(8,7,11,0.75))]" />
                {/* numeração em destaque */}
                <div className="absolute bottom-6 left-6 z-[4] flex items-end gap-4" aria-hidden="true">
                  <span className="relative block h-[clamp(4rem,7vw,7rem)] overflow-hidden text-[clamp(4rem,7vw,7rem)] font-semibold leading-none tracking-[-0.06em]">
                    {solutions.map((s, i) => (
                      <span
                        key={s.id}
                        className="block transition-transform duration-700 ease-[var(--ease-out-expo)]"
                        style={{ transform: `translateY(${-active * 100}%)` }}
                      >
                        {s.index}
                      </span>
                    ))}
                  </span>
                  <span className="tech-label mb-3 text-white/60">/ {String(solutions.length).padStart(2, "0")}</span>
                </div>
                <span className="tech-label absolute right-6 top-6 z-[4] text-white/55">{current.illustrative ? "Imagem ilustrativa" : "Registro de obra"}</span>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-white/55">
                <span className="tech-label">{current.title}</span>
                <span className="flex gap-1.5" aria-hidden="true">
                  {solutions.map((s, i) => (
                    <span key={s.id} className={`block h-px transition-all duration-500 ${i === active ? "w-8 bg-violeta" : "w-4 bg-white/25"}`} />
                  ))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </RevealScope>
    </section>
  );
}
