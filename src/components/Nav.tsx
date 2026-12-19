import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CloseIcon, MenuIcon } from "./icons.tsx";

const links = [
  { href: "#ugc", id: "ugc", label: "UGC" },
  { href: "#edicion", id: "edicion", label: "Editing" },
  { href: "#viral", id: "viral", label: "Viralized" },
  { href: "#resultados", id: "resultados", label: "Results" },
  { href: "#contacto", id: "contacto", label: "Contact" },
];

export function Nav() {
  const reduce = useReducedMotion() === true;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = ["inicio", ...links.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-5">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/10 bg-ink/80 px-4 py-2.5 text-ivory shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl md:px-6 ${scrolled ? "shadow-[0_16px_40px_rgba(30,22,18,0.22)]" : ""}`}
      >
        <a href="#inicio" className="text-[11px] font-semibold tracking-[0.18em] sm:text-xs">
          KRISTEL FLORES
        </a>
        <nav className="hidden items-center gap-5 md:flex" aria-label="Secciones">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? "true" : undefined}
              className={`text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${active === link.id ? "text-ivory" : "text-sand/80 hover:text-ivory"}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <span className="sr-only">Abrir menú</span>
          <MenuIcon />
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div className="fixed inset-0 z-50 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" className="absolute inset-0 bg-ink/55 backdrop-blur-sm" aria-label="Cerrar menú" onClick={() => setOpen(false)} />
            <motion.nav
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Secciones"
              initial={reduce ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: "100%" }}
              transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-[min(100%,22rem)] flex-col bg-ivory px-7 py-8 text-ink shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-[0.18em]">KRISTEL FLORES</p>
                <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-sand" onClick={() => setOpen(false)} autoFocus>
                  <span className="sr-only">Cerrar</span>
                  <CloseIcon />
                </button>
              </div>
              <div className="mt-10 flex flex-col gap-2">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-3 py-3 text-lg font-semibold tracking-tight hover:bg-cream"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
