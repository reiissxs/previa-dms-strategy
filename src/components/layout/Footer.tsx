"use client";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { BRAND_PATHS as P } from "@/components/brand/paths";
import { siteConfig, getDirectContactHref, hasWhatsApp } from "@/config/site";
import { solutions } from "@/content/solutions";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function Footer() {
    const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    e.currentTarget.style.setProperty("--mo", "1");
  };

  return (
    <footer data-theme="dark" className="relative overflow-clip bg-preto text-white">
      <div className="container-dms pt-24 md:pt-32">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-12 lg:gap-14">
          <div className="col-span-2 lg:col-span-4">
            <Logo tone="light" className="h-10 w-auto" />
            <p className="mt-6 max-w-[18rem] text-sm leading-relaxed text-white/45">
              {siteConfig.slogan}
            </p>
            <p className="tech-label mt-4 text-white/40">{siteConfig.motto}</p>
          </div>
          <nav aria-label="Rodapé — institucional" className="lg:col-span-2 lg:col-start-6">
            <p className="tech-label mb-5 text-white/55">Navegação</p>
            <ul className="space-y-3 text-sm">
              {siteConfig.nav.map((n) => (
                <li key={n.id}>
                  <a href={n.href} className="link-line text-white/70 hover:text-white">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-2">
            <p className="tech-label mb-5 text-white/55">Soluções</p>
            <ul className="space-y-3 text-sm">
              {solutions.map((s) => (
                <li key={s.id}>
                  <a href="#solucoes" className="link-line text-white/70 hover:text-white">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-2 lg:col-span-3">
            <p className="tech-label mb-5 text-white/55">Contato</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={siteConfig.social.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2 text-white/70 hover:text-white">
                  <InstagramIcon size={15} /> Instagram
                </a>
              </li>
              {hasWhatsApp && (
                <li>
                  <a href={getDirectContactHref()} target="_blank" rel="noopener noreferrer" className="link-line text-white/70 hover:text-white">WhatsApp {siteConfig.contact.phoneDisplay}</a>
                </li>
              )}
              {siteConfig.contact.email && (
                <li>
                  <a href={`mailto:${siteConfig.contact.email}`} className="link-line break-all text-white/70 hover:text-white">{siteConfig.contact.email}</a>
                </li>
              )}
              <li>
                <a href="#contato" className="link-line text-white/70 hover:text-white">Solicitar orçamento</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 py-8 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.legalName} Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="/politica-de-privacidade" className="link-line hover:text-white">Política de privacidade</a>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="group inline-flex min-h-11 items-center gap-3 text-white/60 hover:text-white"
            >
              Voltar ao topo
              <span className="grid size-10 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-violeta group-hover:bg-roxo">
                <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Marca monumental com reflexo violeta que segue o cursor */}
      <div
        onPointerMove={onMove}
        onPointerLeave={(e) => e.currentTarget.style.setProperty("--mo", "0")}
        className="footer-mark relative px-[var(--gutter)] pb-[2vw]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 618 150" className="block w-full">
          <path d={P.D} fill="#14111a" />
          <path d={P.M} fill="#14111a" />
          <path d={P.T} fill="#1c1426" />
          <path d={P.S} fill="#14111a" />
        </svg>
        <div className="footer-glow pointer-events-none absolute inset-0 px-[var(--gutter)] pb-[2vw]">
          <svg viewBox="0 0 618 150" className="block w-full">
            <path d={P.D} fill="#fff" />
            <path d={P.M} fill="#fff" />
            <path d={P.T} fill="#fff" />
            <path d={P.S} fill="#fff" />
          </svg>
        </div>
      </div>
    </footer>
  );
}
