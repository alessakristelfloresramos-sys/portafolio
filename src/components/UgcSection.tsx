import { useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import {
  UGC_FILTERS,
  durationLabel,
  featuredUgc,
  ugcVideos,
  type CatalogVideo,
  type UgcFilter,
} from "../data/catalog.ts";
import { useUi } from "../context/useUi.ts";
import { ArrowIcon } from "./icons.tsx";
import { PosterFrame } from "./PosterFrame.tsx";
import { Reveal, SectionIntro } from "./ui.tsx";

export function UgcSection() {
  const { openVideo } = useUi();
  const reduce = useReducedMotion() === true;
  const [filter, setFilter] = useState<UgcFilter>("Todos");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const visible = filter === "Todos" ? ugcVideos : ugcVideos.filter((video) => video.tags.includes(filter));

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const element = scrollerRef.current;
    if (!element) return;
    drag.current = { down: true, x: event.clientX, left: element.scrollLeft, moved: false };
    element.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.down || !scrollerRef.current) return;
    const delta = event.clientX - drag.current.x;
    if (Math.abs(delta) > 6) drag.current.moved = true;
    scrollerRef.current.scrollLeft = drag.current.left - delta;
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    drag.current.down = false;
    scrollerRef.current?.releasePointerCapture(event.pointerId);
    if (drag.current.moved) {
      window.setTimeout(() => {
        drag.current.moved = false;
      }, 0);
    }
  };

  const openCard = (video: CatalogVideo) => {
    if (drag.current.moved) return;
    openVideo(video);
  };

  return (
    <section id="ugc" className="px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionIntro index="02" eyebrow="My UGC Content" title="My UGC" italic="Content">
            Nueve videos reales, listos para reproducirse aquí. Cero stock. Los cuatro destacados conservan el orden aprobado y el carrusel reúne el catálogo completo.
          </SectionIntro>
        </Reveal>

        <div className="scroller flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-[1.15fr_1fr_0.92fr_1.02fr] lg:items-end lg:gap-5">
          {featuredUgc.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06} className="w-[84%] shrink-0 snap-start md:w-auto">
              <button type="button" data-video-id={item.id} onClick={() => openVideo(item)} className="group lift w-full text-left">
                <PosterFrame item={item} />
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {String(index + 1).padStart(2, "0")} · Destacado · {item.kicker}
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="text-sm text-muted">
                  {item.client === item.title ? durationLabel(item.duration) : `${item.client} · ${durationLabel(item.duration)}`}
                </p>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 rounded-[32px] bg-[radial-gradient(700px_240px_at_10%_0%,rgba(156,138,121,0.28),transparent_55%),linear-gradient(165deg,#3a281e,#1e1612)] p-4 text-ivory shadow-[0_30px_70px_rgba(30,22,18,0.18)] sm:p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">Carrusel interactivo · catálogo completo</p>
              <h3 className="mt-2 font-serif text-3xl italic sm:text-4xl">My UGC</h3>
              <p className="mt-2 max-w-xl text-sm text-sand/90">Reproducción directa. Los filtros recorren las categorías reales del catálogo.</p>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sand">Deslizable</p>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-1" role="toolbar" aria-label="Filtrar catálogo UGC">
            {UGC_FILTERS.map((item) => {
              const count = item === "Todos" ? ugcVideos.length : ugcVideos.filter((video) => video.tags.includes(item)).length;
              const selected = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setFilter(item);
                    scrollerRef.current?.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
                  }}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${selected ? "bg-ivory text-ink" : "border border-white/15 text-sand hover:border-white/40"}`}
                >
                  {item} · {count}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-end gap-2">
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15"
              aria-label="Desplazar catálogo a la izquierda"
              onClick={() => scrollerRef.current?.scrollBy({ left: -280, behavior: reduce ? "auto" : "smooth" })}
            >
              <ArrowIcon className="h-4 w-4 rotate-180" />
            </button>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15"
              aria-label="Desplazar catálogo a la derecha"
              onClick={() => scrollerRef.current?.scrollBy({ left: 280, behavior: reduce ? "auto" : "smooth" })}
            >
              <ArrowIcon className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={scrollerRef}
            className="scroller mt-4 flex cursor-grab gap-4 overflow-x-auto pb-2 active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            {visible.map((item) => (
              <button
                key={item.id}
                type="button"
                data-video-id={item.id}
                onClick={() => openCard(item)}
                className="group w-[68%] shrink-0 snap-start text-left sm:w-[240px]"
              >
                <PosterFrame item={item} />
                <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
                <p className="text-xs uppercase tracking-[0.12em] text-sand">{item.kicker}</p>
                <p className="mt-1 text-sm text-sand/80">{durationLabel(item.duration)}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
