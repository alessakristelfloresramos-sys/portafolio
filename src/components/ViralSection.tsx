import { fortius, videoById, vincula } from "../data/catalog.ts";
import { useUi } from "../context/useUi.ts";
import { PosterFrame } from "./PosterFrame.tsx";
import { Badge, CountUp, Reveal, SectionIntro } from "./ui.tsx";

export function ViralSection() {
  const { openVideo } = useUi();
  const queTeDigo = videoById("edited-01");
  const auxilio = videoById("edited-02");
  const teaser = videoById("edited-06");
  const oracion = fortius.videos.find((video) => video.title === "Una oración efectiva");
  const pues = fortius.videos.find((video) => video.title === "Pues que te digo");
  const copa = fortius.videos.find((video) => video.title.startsWith("Copa de la Amistad"));
  const triste = fortius.videos.find((video) => video.title === "Triste cuando pasa esto");
  const promo = vincula.reels.find((reel) => reel.title.startsWith("Promo"));
  const auxilioReel = vincula.reels.find((reel) => reel.title === "Auxilio");

  return (
    <section id="viral" className="relative bg-ink px-5 pb-20 pt-24 text-ivory md:px-8 md:pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ivory to-transparent" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionIntro index="03B" eyebrow="Viralized Content" title="Viralized" italic="Content" tone="light">
            Piezas con tracción orgánica comprobada. Las vistas, los likes y la plataforma se muestran por separado, con fecha de publicación y fecha de captura.
          </SectionIntro>
        </Reveal>

        <p className="mb-8 max-w-3xl text-sm leading-relaxed text-sand">
          Fortius · {fortius.period} · captura {fortius.captured}. El periodo suma {fortius.totals.views} vistas en {fortius.totals.videos} videos. Víncula · {vincula.period} · captura {vincula.captured}.
        </p>

        <div className="grid gap-3 md:grid-cols-3">
          {[
            oracion ? { value: oracion.views, label: `Vistas · ${oracion.title}`, note: "TikTok · métrica verificada" } : null,
            pues ? { value: pues.views, label: `Vistas · ${pues.title}`, note: "TikTok · reproducible" } : null,
            auxilioReel ? { value: auxilioReel.likes, label: `Likes · ${auxilioReel.title}`, note: "IG Reels · top reel" } : null,
          ]
            .filter((item): item is { value: string; label: string; note: string } => Boolean(item))
            .map((item, index) => (
            <Reveal key={item.label} delay={index * 0.06}>
              <article className="glass-dark rounded-[24px] px-5 py-6">
                <CountUp value={item.value} className="text-5xl font-extrabold tracking-[-0.04em] tabular-nums" />
                <p className="mt-3 text-sm text-ivory">{item.label}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-sand">{item.note}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {oracion ? (
          <Reveal>
            <article className="glass-dark flex h-full flex-col rounded-[28px] p-5">
              <Badge tone="dark">TikTok · métrica verificada</Badge>
              <p className="mt-6 text-4xl font-extrabold tabular-nums">{oracion.views}</p>
              <h3 className="mt-3 text-xl font-semibold">{oracion.title}</h3>
              <p className="mt-2 text-sm text-sand">
                {oracion.likes} likes · {oracion.published}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-sand/90">Cifra tomada de la captura pública del {fortius.captured}.</p>
            </article>
          </Reveal>
          ) : null}

          {queTeDigo ? (
            <Reveal delay={0.05}>
              <button type="button" data-video-id={queTeDigo.id} onClick={() => openVideo(queTeDigo)} className="group lift h-full w-full text-left">
                <PosterFrame item={queTeDigo} />
                <Badge tone="dark">TikTok · reproducible</Badge>
                <h3 className="mt-3 text-lg font-semibold">{queTeDigo.title}</h3>
                <p className="mt-1 text-sm text-sand">{queTeDigo.metric}</p>
              </button>
            </Reveal>
          ) : null}

          {copa ? (
          <Reveal delay={0.08}>
            <article className="glass-dark flex h-full flex-col rounded-[28px] p-5">
              <Badge tone="dark">TikTok · métrica verificada</Badge>
              <p className="mt-6 text-4xl font-extrabold tabular-nums">{copa.views}</p>
              <h3 className="mt-3 text-xl font-semibold">{copa.title}</h3>
              <p className="mt-2 text-sm text-sand">
                {copa.likes} likes · {copa.published}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-sand/90">Cifra tomada de la captura pública del {fortius.captured}.</p>
            </article>
          </Reveal>
          ) : null}

          {auxilio ? (
            <Reveal delay={0.12}>
              <button type="button" data-video-id={auxilio.id} onClick={() => openVideo(auxilio)} className="group lift h-full w-full text-left">
                <PosterFrame item={auxilio} />
                <Badge tone="dark">IG Reels · reproducible</Badge>
                <h3 className="mt-3 text-lg font-semibold">{auxilio.title}</h3>
                <p className="mt-1 text-sm text-sand">{auxilio.metric}</p>
              </button>
            </Reveal>
          ) : null}
        </div>

        <Reveal className="mt-6">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 sm:p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sand">También en este periodo</p>
            <ul className="mt-3 grid gap-3 lg:grid-cols-3">
              {triste ? (
              <li className="text-sm leading-relaxed">
                <span className="font-semibold">{triste.title}</span>
                <span className="mt-1 block text-sand">
                  {triste.views} vistas · {triste.likes} likes · {triste.published}
                </span>
              </li>
              ) : null}
              {promo ? (
              <li className="text-sm leading-relaxed">
                <span className="font-semibold">{promo.title}</span>
                <span className="mt-1 block text-sand">
                  {promo.likes} likes · {promo.comments} comentarios · {promo.published}
                </span>
              </li>
              ) : null}
              <li className="text-sm leading-relaxed">
                <span className="font-semibold">{teaser?.title}</span>
                <span className="mt-1 block text-sand">{teaser?.metric}</span>
                {teaser ? (
                  <button type="button" className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory underline-offset-4 hover:underline" onClick={() => openVideo(teaser)}>
                    Reproducir
                  </button>
                ) : null}
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
