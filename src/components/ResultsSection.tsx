import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  asset,
  brandSpreads,
  compactToNumber,
  fortius,
  otherProjects,
  personal,
  separationNote,
  videoByFile,
  vincula,
} from "../data/catalog.ts";
import { useUi } from "../context/useUi.ts";
import { CountUp, Reveal, SectionIntro } from "./ui.tsx";

const spreadCopy: Record<string, { alt: string; caption: string }> = {
  "brandbooks/brava-01.jpg": {
    alt: "Portada del Brand Book v3.0 de BRAVA Fashion, Cali 2026.",
    caption: "Portada editorial con el logotipo y la línea «Identidad visual · Moda, cultura y experiencias».",
  },
  "brandbooks/brava-02.jpg": {
    alt: "Índice del manual de identidad de BRAVA Fashion.",
    caption: "Contenido del manual: 15 capítulos, incluida la dirección audiovisual.",
  },
  "brandbooks/vincula-02.jpg": {
    alt: "Contenido del manual de marca de Víncula.",
    caption: "Índice del brand book: identidad verbal, identidad visual, aplicaciones y normas de uso.",
  },
  "brandbooks/vincula-04.jpg": {
    alt: "Lámina Qué es Víncula del brand book del festival.",
    caption: "El manual define a Víncula como un evento académico y cultural de tres días.",
  },
};

function Kpi({ value, label, tone }: { value: string; label: string; tone: "dark" | "light" }) {
  return (
    <div className={tone === "dark" ? "rounded-2xl bg-black/25 px-4 py-4" : "rounded-2xl bg-white/75 px-4 py-4 ring-1 ring-white"}>
      <CountUp value={value} className="block text-3xl font-extrabold tracking-[-0.04em] tabular-nums sm:text-4xl" />
      <p className={`mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] ${tone === "dark" ? "text-sand" : "text-muted"}`}>{label}</p>
    </div>
  );
}

export function ResultsSection() {
  const { openVideo, openLightbox } = useUi();
  const reduce = useReducedMotion() === true;
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInView = useInView(chartRef, { once: true, amount: 0.3 });
  const [selected, setSelected] = useState(0);
  const maxViews = Math.max(...fortius.videos.map((video) => compactToNumber(video.views)), 1);
  const brava = otherProjects.find((project) => project.name === "BRAVA Fashion");
  const documented = otherProjects.filter((project) => project.name !== "BRAVA Fashion");
  const bravaSpreads = brandSpreads.filter((spread) => spread.file.includes("brava"));
  const vinculaSpreads = brandSpreads.filter((spread) => spread.file.includes("vincula"));

  return (
    <section
      id="resultados"
      className="bg-[linear-gradient(180deg,#1e1612_0%,#1e1612_1.25rem,#f3ece1_6.5rem,#fbf8f3_16rem,#f7f1e8_100%)] px-5 pb-20 pt-24 md:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionIntro index="04" eyebrow="Strategic Numbers & Results" title="Strategic" italic="Numbers">
            {separationNote} Cada bloque conserva su periodo, su plataforma y su fuente.
          </SectionIntro>
        </Reveal>

        <div id="personal" data-anchor className="glass rounded-[32px] p-5 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">04A — Cuenta personal</p>
          <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              My Personal <span className="font-serif italic">Account</span>
            </h3>
            <p className="text-sm text-muted">
              TikTok {personal.accounts.tiktok} · Instagram {personal.accounts.instagram}
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {personal.metrics.map((metric) => (
              <Kpi key={metric.label} value={metric.value} label={metric.label} tone="light" />
            ))}
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {personal.metrics.map((metric) => (
              <article key={`${metric.label}-detail`} className="rounded-2xl bg-white/55 p-4 ring-1 ring-white">
                <h4 className="text-sm font-semibold">{metric.label}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{metric.detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-muted">{personal.source}</p>
        </div>

        <div id="fortius" data-anchor className="mt-8 rounded-[32px] bg-[radial-gradient(700px_280px_at_90%_0%,rgba(156,138,121,0.28),transparent_50%),linear-gradient(165deg,#3a281e,#1e1612)] p-5 text-ivory shadow-[0_30px_70px_rgba(30,22,18,0.16)] sm:p-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">04B — Caso estrella · {fortius.role}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Fortius Volleyball Club</h3>
              <p className="mt-2 text-sm text-sand">
                {fortius.account} · {fortius.platform}
              </p>
            </div>
            <p className="max-w-xs text-right text-xs uppercase tracking-[0.14em] text-sand">
              {fortius.period}
              <span className="mt-1 block normal-case tracking-normal">Captura verificada {fortius.captured}</span>
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Kpi value={fortius.totals.views} label="Vistas totales" tone="dark" />
            <Kpi value={fortius.totals.likes} label="Likes acumulados" tone="dark" />
            <Kpi value={fortius.totals.avg_views_per_video} label="Promedio vistas / video" tone="dark" />
            <Kpi value={fortius.totals.like_view_ratio} label="Ratio likes / vistas" tone="dark" />
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
            <div ref={chartRef} className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sand">
                Desglose · {fortius.totals.videos} videos · la barra mide vistas
              </p>
              {fortius.videos.map((video, index) => {
                const width = (compactToNumber(video.views) / maxViews) * 100;
                const playable = videoByFile(video.file);
                const active = selected === index;
                return (
                  <div key={video.title} className={`rounded-2xl p-3 ${active ? "bg-white/10" : "bg-white/5"}`}>
                    <button type="button" className="w-full text-left" aria-pressed={active} onClick={() => setSelected(index)}>
                      <span className="flex items-baseline justify-between gap-3 text-sm">
                        <span className="font-semibold">{video.title}</span>
                        <span className="shrink-0 tabular-nums">{video.views} vistas</span>
                      </span>
                      <span className="mt-2 block h-2.5 overflow-hidden rounded-full bg-white/10">
                        <motion.span
                          className="block h-full rounded-full bg-gradient-to-r from-sand to-ivory"
                          initial={{ width: reduce ? `${width}%` : "0%" }}
                          animate={{ width: chartInView || reduce ? `${width}%` : "0%" }}
                          transition={{ duration: reduce ? 0 : 0.9, delay: index * 0.08, ease: "easeOut" }}
                        />
                      </span>
                      <span className="mt-2 block text-xs text-sand">
                        {video.likes} likes · {video.published}
                      </span>
                    </button>
                    {playable ? (
                      <div className="mt-3">
                        <button type="button" className="rounded-full bg-ivory px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink" onClick={() => openVideo(playable)}>
                          Reproducir
                        </button>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <figure className="overflow-hidden rounded-[24px] bg-white/5 ring-1 ring-white/10">
              <img
                src={asset(fortius.evidence)}
                width={1604}
                height={850}
                alt="Captura pública de métricas de TikTok de Fortius Volleyball Club, 30 nov 2026."
                className="h-auto w-full"
                loading="lazy"
              />
            </figure>
          </div>
        </div>

        <div id="vincula" data-anchor className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="glass rounded-[32px] p-5 sm:p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Víncula Festival · {vincula.role}</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-tight">
              Víncula <span className="font-serif italic">Festival</span>
            </h3>
            <p className="mt-2 text-sm text-muted">
              {vincula.account} · {vincula.platform}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-taupe">
              {vincula.period} · Captura {vincula.captured}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <Kpi value={vincula.totals.likes} label="Likes en 3 Reels" tone="light" />
              <Kpi value={vincula.totals.comments} label="Comentarios" tone="light" />
              <Kpi value={String(vincula.totals.reels)} label="Reels públicos" tone="light" />
            </div>
          </div>
          <div className="glass rounded-[32px] p-5 sm:p-7">
            <ul className="space-y-4">
              {vincula.reels.map((reel) => {
                const playable = videoByFile(reel.file);
                return (
                  <li key={reel.title} className="border-b border-sand/40 pb-4 last:border-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold">{reel.title}</h4>
                      <p className="text-sm tabular-nums text-chocolate">
                        {reel.likes} likes · {reel.comments} comentarios
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-muted">
                      {reel.role} · {reel.published}
                    </p>
                    {playable ? (
                      <div className="mt-3">
                        <button type="button" className="rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory" onClick={() => openVideo(playable)}>
                          Reproducir
                        </button>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <figure className="mt-5 overflow-hidden rounded-[24px] ring-1 ring-white">
              <img
                src={asset(vincula.evidence)}
                width={1604}
                height={850}
                alt="Captura pública de métricas de Instagram Reels de Víncula Festival, 30 nov 2026."
                className="h-auto w-full"
                loading="lazy"
              />
            </figure>
          </div>
        </div>

        <div id="identidad" data-anchor className="mt-14">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Design & visual identity</p>
            <h3 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Identidad visual <span className="font-serif italic">en contexto</span>
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Láminas de los manuales de marca. No son una galería suelta: acompañan el trabajo de identidad documentado. La única fotografía personal del sitio sigue siendo la del Home.
            </p>
          </Reveal>

          <div className="mt-8 grid items-center gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div>
              <h4 className="text-2xl font-semibold">BRAVA Fashion</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted">{brava?.detail}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                La portada presenta el logotipo y la línea «Identidad visual · Moda, cultura y experiencias», con pie Cali · 2026. La segunda lámina es el índice de 15 capítulos, de la portada editorial a la dirección audiovisual, la tipografía y las redes.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {bravaSpreads.map((spread) => {
                const copy = spreadCopy[spread.file];
                return (
                  <button key={spread.file} type="button" className="lift overflow-hidden rounded-[24px] bg-white text-left shadow-[0_16px_40px_rgba(58,40,30,0.08)]" onClick={() => openLightbox({ src: asset(spread.file), alt: copy?.alt ?? spread.file, caption: copy?.caption ?? spread.source })}>
                    <img src={asset(spread.file)} alt={copy?.alt ?? "Lámina del brand book de BRAVA Fashion."} width={994} height={1404} className="h-auto w-full" loading="lazy" />
                    <span className="block px-3 py-3 text-xs leading-relaxed text-muted">{copy?.caption}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="grid gap-3">
              {vinculaSpreads.map((spread) => {
                const copy = spreadCopy[spread.file];
                return (
                  <button key={spread.file} type="button" className="lift overflow-hidden rounded-[24px] bg-white text-left shadow-[0_16px_40px_rgba(58,40,30,0.08)]" onClick={() => openLightbox({ src: asset(spread.file), alt: copy?.alt ?? spread.file, caption: copy?.caption ?? spread.source })}>
                    <img src={asset(spread.file)} alt={copy?.alt ?? "Lámina del brand book de Víncula."} width={1600} height={900} className="h-auto w-full" loading="lazy" />
                    <span className="block px-4 py-3 text-xs leading-relaxed text-muted">{copy?.caption}</span>
                  </button>
                );
              })}
            </div>
            <div>
              <h4 className="text-2xl font-semibold">Víncula Brand Book</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Sistema de marca del festival, en paralelo a la estrategia digital y de branding ({vincula.period.replace("Publicaciones ", "")}). El manual ordena identidad verbal, identidad visual, aplicaciones y normas de uso, y define el evento de tres días.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {documented.map((project) => (
              <article key={project.name} className="rounded-[24px] border border-sand/70 bg-white/45 px-5 py-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-taupe">Otros proyectos documentados</p>
                <h4 className="mt-2 text-xl font-semibold">{project.name}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{project.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
