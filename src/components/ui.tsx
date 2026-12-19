import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion() === true;
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduce ? { duration: 0 } : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

type StatParts = {
  target: number;
  decimals: number;
  suffix: string;
  grouped: boolean;
};

function splitStat(value: string): StatParts | null {
  const match = value.trim().match(/^(-?[0-9][0-9.,]*)(.*)$/);
  if (!match) return null;
  const numeric = match[1].replace(/,/g, "");
  const target = Number(numeric);
  if (!Number.isFinite(target)) return null;
  return {
    target,
    decimals: numeric.includes(".") ? (numeric.split(".")[1]?.length ?? 0) : 0,
    suffix: match[2],
    grouped: match[1].includes(","),
  };
}

function formatParts(amount: number, parts: StatParts) {
  if (parts.grouped) return Math.round(amount).toLocaleString("en-US");
  if (parts.decimals > 0) return amount.toFixed(parts.decimals);
  return Math.round(amount).toString();
}

export function CountUp({ value, className }: { value: string; className?: string }) {
  const reduce = useReducedMotion() === true;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const parts = splitStat(value);
  const resting = !parts || reduce ? value : `${formatParts(0, parts)}${parts.suffix}`;
  const [text, setText] = useState(resting);

  useEffect(() => {
    const parsed = splitStat(value);
    if (!parsed || reduce || !inView) return;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / 1300);
      const eased = 1 - (1 - progress) ** 3;
      if (progress >= 1) {
        setText(value);
        return;
      }
      setText(`${formatParts(parsed.target * eased, parsed)}${parsed.suffix}`);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}

export function Badge({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "produced";
}) {
  const toneClass =
    tone === "dark"
      ? "bg-white/10 text-sand"
      : tone === "produced"
        ? "bg-[#f0e2d2] text-chocolate"
        : "bg-white/80 text-chocolate ring-1 ring-sand/80";
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${toneClass}`}>
      {children}
    </span>
  );
}

export function SectionIntro({
  index,
  eyebrow,
  title,
  italic,
  children,
  tone = "dark",
  aside,
}: {
  index: string;
  eyebrow: string;
  title: string;
  italic?: string;
  children?: ReactNode;
  tone?: "dark" | "light";
  aside?: ReactNode;
}) {
  const light = tone === "light";
  return (
    <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <p className={`text-[0.72rem] font-semibold uppercase tracking-[0.2em] ${light ? "text-sand" : "text-muted"}`}>
          {index} — {eyebrow}
        </p>
        <h2 className={`mt-3 text-[2.4rem] font-bold leading-[0.95] tracking-[-0.04em] sm:text-5xl ${light ? "text-ivory" : "text-ink"}`}>
          {title}{" "}
          {italic ? <span className="font-serif text-[0.92em] font-medium italic tracking-normal">{italic}</span> : null}
        </h2>
        {children ? (
          <div className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${light ? "text-sand" : "text-muted"}`}>
            {children}
          </div>
        ) : null}
      </div>
      {aside}
    </div>
  );
}
