import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useUi } from "../context/useUi.ts";
import type { CatalogVideo } from "../data/catalog.ts";
import { durationLabel } from "../data/catalog.ts";
import { CloseIcon, MuteIcon, PauseIcon, PlayIcon, VolumeIcon } from "./icons.tsx";
import { Badge } from "./ui.tsx";

function formatClock(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const total = Math.max(0, Math.floor(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function VideoDialog({ item, onClose }: { item: CatalogVideo; onClose: () => void }) {
  const reduce = useReducedMotion() === true;
  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(item.duration);
  const [failed, setFailed] = useState(false);
  const titleId = `video-title-${item.id}`;

  useEffect(() => {
    const root = dialogRef.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const selector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const nodes = () =>
      [...(root?.querySelectorAll<HTMLElement>(selector) ?? [])].filter((element) => !element.hasAttribute("disabled"));
    nodes()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.code === "Space" && event.target instanceof HTMLElement) {
        const tag = event.target.tagName;
        if (tag !== "BUTTON" && tag !== "INPUT" && tag !== "A") {
          event.preventDefault();
          const video = videoRef.current;
          if (!video) return;
          if (video.paused) void video.play();
          else video.pause();
        }
      }
      if (event.key !== "Tab") return;
      const items = nodes();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [onClose]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.volume = 0;
    void video.play().catch(() => setPlaying(false));
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    video.volume = nextMuted ? 0 : 1;
    setMuted(nextMuted);
    if (!nextMuted && video.paused) void video.play();
  };

  const onSeek = (value: string) => {
    const video = videoRef.current;
    const next = Number(value);
    if (video) video.currentTime = next;
    setTime(next);
  };

  const progress = length > 0 ? `${(time / length) * 100}%` : "0%";

  return (
    <motion.div
      className="fixed inset-0 z-[60] overflow-y-auto bg-ink/78 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
      onClick={onClose}
    >
      <div className="flex min-h-full items-center justify-center px-4 py-16">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          data-modal="video"
          className="grid w-full max-w-5xl items-center gap-6 lg:grid-cols-[auto_minmax(240px,320px)]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mx-auto w-[min(100%,calc(68dvh*9/16))]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[24px] bg-black shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              <video
                ref={videoRef}
                data-modal-video
                className="h-full w-full object-contain"
                src={item.src}
                poster={item.poster}
                playsInline
                preload="metadata"
                muted
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(event: SyntheticEvent<HTMLVideoElement>) => setTime(event.currentTarget.currentTime)}
                onLoadedMetadata={(event: SyntheticEvent<HTMLVideoElement>) => {
                  if (Number.isFinite(event.currentTarget.duration)) setLength(event.currentTarget.duration);
                }}
                onError={() => setFailed(true)}
                onClick={togglePlay}
              />
              {failed ? (
                <p className="absolute inset-x-4 bottom-4 rounded-2xl bg-ink/80 px-3 py-2 text-center text-sm text-ivory">
                  No se pudo cargar el video.
                </p>
              ) : null}
            </div>
            <div className="mt-3 flex items-center gap-3 text-ivory">
              <button type="button" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ivory text-ink" onClick={togglePlay} aria-label={playing ? "Pausar" : "Reproducir"}>
                {playing ? <PauseIcon /> : <PlayIcon className="ml-0.5 h-4 w-4" />}
              </button>
              <span className="w-16 shrink-0 text-xs tabular-nums">
                {formatClock(time)} / {formatClock(length)}
              </span>
              <input
                className="scrubber"
                style={{ "--progress": progress } as CSSProperties}
                type="range"
                min={0}
                max={length || 0}
                step={0.05}
                value={Math.min(time, length || 0)}
                aria-label="Progreso del video"
                onChange={(event) => onSeek(event.target.value)}
              />
              <button type="button" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20" onClick={toggleSound} aria-label={muted ? "Activar sonido" : "Silenciar"} aria-pressed={!muted}>
                {muted ? <MuteIcon /> : <VolumeIcon />}
              </button>
            </div>
          </div>

          <aside className="text-ivory">
            <Badge tone={item.badge.startsWith("Producido") ? "produced" : "dark"}>{item.badge}</Badge>
            <h2 id={titleId} className="mt-4 text-3xl font-semibold tracking-tight">
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sand">{item.role}</p>
            {item.metric ? (
              <p className="mt-4 max-w-sm text-pretty rounded-2xl bg-white/10 px-3 py-2 text-sm leading-snug">{item.metric}</p>
            ) : null}
            <p className="mt-4 text-xs uppercase tracking-[0.14em] text-sand">
              {durationLabel(item.duration)} · {item.client}
            </p>
            <p className="mt-4 text-xs text-sand/80">El video abre en silencio. El sonido se activa con el botón.</p>
          </aside>
          <button type="button" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-ivory text-ink" onClick={onClose} aria-label="Cerrar">
            <CloseIcon />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function VideoModal() {
  const { video, closeVideo } = useUi();
  return (
    <AnimatePresence>
      {video ? <VideoDialog key={video.id} item={video} onClose={closeVideo} /> : null}
    </AnimatePresence>
  );
}
