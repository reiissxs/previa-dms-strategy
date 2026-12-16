"use client";
import { useEffect, useRef, useState } from "react";
import { BRAND_PATHS as P } from "@/components/brand/paths";
import { gsap } from "@/lib/gsap";
import { story } from "@/lib/story";

const KEY = "dms-intro-seen";

/**
 * Abertura (≤ 1,5 s), apenas na primeira visita da sessão.
 * Não aguarda recursos 3D e nunca bloqueia a navegação: a página por trás
 * já está renderizada e o overlay ignora eventos de ponteiro.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const finish = () => {
      html.classList.add("intro-done");
      window.dispatchEvent(new Event("dms:intro-done"));
      story.ready = true;
      setDone(true);
    };
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce || !root.current) {
      finish();
      return;
    }

    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish });
    tl.set(q(".pl-m"), { opacity: 0, scale: 0.92, transformOrigin: "50% 60%" })
      .set(q(".pl-tri"), { y: -70, opacity: 0 })
      .set(q(".pl-rest"), { opacity: 0, x: (i: number) => (i === 0 ? 40 : -40) })
      .set(q(".pl-word"), { opacity: 0, y: 14 })
      .set(q(".pl-sweep"), { strokeDashoffset: 1 })
      .to(q(".pl-m"), { opacity: 1, scale: 1, duration: 0.45 }, 0.05)
      .to(q(".pl-sweep"), { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, 0.1)
      .to(q(".pl-sweep"), { opacity: 0, duration: 0.25 }, 0.62)
      .to(q(".pl-tri"), { y: 0, opacity: 1, duration: 0.42, ease: "back.out(1.6)" }, 0.32)
      .to(q(".pl-rest"), { opacity: 1, x: 0, duration: 0.4 }, 0.68)
      .to(q(".pl-word"), { opacity: 1, y: 0, duration: 0.35 }, 0.76)
      .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 0.55, ease: "expo.inOut" }, 0.98);
    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="preloader" aria-hidden="true" style={{ clipPath: "inset(0 0 0% 0)" }}>
      <svg viewBox="-20 -20 658 252" className="w-[min(68vw,440px)] overflow-visible">
        <defs>
          <linearGradient id="pl-metal" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0" stopColor="#f4f5f7" />
            <stop offset="0.45" stopColor="#a3aeb9" />
            <stop offset="0.55" stopColor="#d9dde2" />
            <stop offset="1" stopColor="#7d8894" />
          </linearGradient>
          <linearGradient id="pl-glow" x1="0" x2="1">
            <stop offset="0" stopColor="#a855f7" stopOpacity="0" />
            <stop offset="0.5" stopColor="#c08bff" />
            <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="pl-rest">
          <path d={P.D} fill="#fff" />
        </g>
        <g className="pl-m">
          <path d={P.M} fill="url(#pl-metal)" />
          <path
            className="pl-sweep"
            d={P.M}
            fill="none"
            stroke="#b57bff"
            strokeWidth="2.5"
            pathLength={1}
            strokeDasharray="0.35 0.65"
            style={{ filter: "drop-shadow(0 0 6px #a855f7)" }}
          />
        </g>
        <path className="pl-tri" d={P.T} fill="#752cb9" />
        <g className="pl-rest">
          <path d={P.S} fill="#fff" />
        </g>
        <path className="pl-word" d={P.STRATEGY} fill="#9a5ae0" />
      </svg>
    </div>
  );
}
