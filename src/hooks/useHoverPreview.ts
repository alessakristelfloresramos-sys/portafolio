import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useUi } from "../context/useUi.ts";

export function useHoverPreview() {
  const { video: modal } = useUi();
  const reduce = useReducedMotion() === true;
  const ref = useRef<HTMLVideoElement>(null);
  const [hovering, setHovering] = useState(false);
  const on = hovering && !modal && !reduce;

  useEffect(() => {
    const element = ref.current;
    if (!on || !element) return;
    element.muted = true;
    element.volume = 0;
    void element.play().catch(() => undefined);
    return () => {
      element.pause();
      element.currentTime = 0;
    };
  }, [on]);

  const start = () => {
    if (reduce || modal) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setHovering(true);
  };

  return {
    ref,
    on,
    start,
    stop: () => setHovering(false),
  };
}
