"use client";
import { forwardRef, useRef } from "react";
import { useFinePointer } from "@/lib/hooks";

type Variant = "primary" | "ghost" | "ghost-light" | "primary-dark";
type Common = {
  variant?: Variant;
  size?: "md" | "sm";
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
};

type AnchorProps = Common & React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type ButtonProps = Common & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

const variantClass: Record<Variant, string> = {
  primary: "btn btn-primary",
  "primary-dark": "btn btn-primary btn-on-dark",
  ghost: "btn btn-ghost",
  "ghost-light": "btn btn-ghost-light",
};

/** Botão com preenchimento direcional (a partir do ponto de entrada) e efeito magnético discreto. */
export const Button = forwardRef<HTMLElement, AnchorProps | ButtonProps>(function Button(props, _ref) {
  const { variant = "primary", size = "md", magnetic = true, className = "", children, ...rest } = props;
  const fine = useFinePointer();
  const el = useRef<HTMLElement | null>(null);

  const setOrigin = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--fx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--fy", `${e.clientY - r.top}px`);
  };
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!magnetic || !fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.18;
    const y = (e.clientY - r.top - r.height / 2) * 0.28;
    e.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const onLeave = (e: React.PointerEvent<HTMLElement>) => {
    setOrigin(e);
    e.currentTarget.style.transform = "";
  };

  const cls = `${variantClass[variant]} ${size === "sm" ? "btn-sm" : ""} transition-transform duration-300 ease-[var(--ease-out-expo)] ${className}`;
  const handlers = { onPointerEnter: setOrigin, onPointerMove: onMove, onPointerLeave: onLeave };

  if ("href" in rest && rest.href !== undefined) {
    const a = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    const external = /^https?:/.test(a.href ?? "");
    return (
      <a
        ref={(n) => {
          el.current = n;
        }}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...a}
        {...handlers}
      >
        {children}
      </a>
    );
  }
  const b = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={(n) => {
        el.current = n;
      }}
      className={cls}
      type={b.type ?? "button"}
      {...b}
      {...handlers}
    >
      {children}
    </button>
  );
});
