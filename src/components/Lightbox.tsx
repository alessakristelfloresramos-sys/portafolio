import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useUi } from "../context/useUi.ts";
import type { LightboxItem } from "../context/ui-context.ts";
import { CloseIcon } from "./icons.tsx";

function LightDialog({ item, onClose }: { item: LightboxItem; onClose: () => void }) {
  const reduce = useReducedMotion() === true;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] overflow-y-auto bg-ink/80 p-4 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
      onClick={onClose}
    >
      <div className="mx-auto flex min-h-full max-w-6xl items-center justify-center">
        <figure className="w-full" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={item.alt}>
          <img src={item.src} alt={item.alt} className="mx-auto max-h-[78dvh] w-auto max-w-full rounded-2xl object-contain" />
          <figcaption className="mt-3 text-center text-sm text-ivory">{item.caption}</figcaption>
        </figure>
      </div>
      <button ref={closeRef} type="button" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-ivory text-ink" onClick={onClose} aria-label="Cerrar">
        <CloseIcon />
      </button>
    </motion.div>
  );
}

export function Lightbox() {
  const { light, closeLightbox } = useUi();
  return (
    <AnimatePresence>
      {light ? <LightDialog key={light.src} item={light} onClose={closeLightbox} /> : null}
    </AnimatePresence>
  );
}
