import { durationLabel, videoById, type CatalogVideo } from "../data/catalog.ts";
import { useUi } from "../context/useUi.ts";
import { PosterFrame } from "./PosterFrame.tsx";
import { Badge, Reveal, SectionIntro } from "./ui.tsx";

function requiredVideo(id: string) {
  const video = videoById(id);
  if (!video) throw new Error(`Falta el video ${id} en el manifest`);
  return video;
}

function WorkButton({
  item,
  size,
}: {
  item: CatalogVideo;
  size: "feature" | "standard" | "compact";
}) {
  const { openVideo } = useUi();
  const tone = item.badge.startsWith("Producido") ? "produced" : "light";
  const meta = (
    <div className="min-w-0">
      <Badge tone={tone}>{item.badge}</Badge>
      <h3 className={`mt-3 font-semibold tracking-tight ${size === "feature" ? "text-2xl sm:text-3xl" : "text-lg"}`}>{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{item.role}</p>
      {item.metric ? <p className="mt-3 text-sm font-semibold text-chocolate">{item.metric}</p> : null}
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-taupe">
        {durationLabel(item.duration)} · {item.client}
      </p>
    </div>
  );

  if (size === "feature") {
    return (
      <button type="button" data-video-id={item.id} onClick={() => openVideo(item)} className="glass group lift grid w-full gap-5 rounded-[30px] p-4 text-left lg:grid-cols-[230px_minmax(0,1fr)] lg:items-center lg:p-6">
        <PosterFrame item={item} />
        {meta}
      </button>
    );
  }

  if (size === "compact") {
    return (
      <button type="button" data-video-id={item.id} onClick={() => openVideo(item)} className="glass group lift flex h-full w-full gap-3 rounded-[24px] p-3 text-left">
        <div className="w-[104px] shrink-0">
          <PosterFrame item={item} />
        </div>
        {meta}
      </button>
    );
  }

  return (
    <button type="button" data-video-id={item.id} onClick={() => openVideo(item)} className="glass group lift flex h-full w-full flex-col gap-4 rounded-[28px] p-3 text-left sm:p-4">
      <div className="mx-auto w-[min(100%,210px)]">
        <PosterFrame item={item} />
      </div>
      <div className="px-1 pb-1">{meta}</div>
    </button>
  );
}

export function EditingSection() {
  const ponds = requiredVideo("edited-07");
  const ponto = requiredVideo("edited-08");
  const roldan = requiredVideo("edited-09");
  const optica = requiredVideo("edited-10");
  const teaser = requiredVideo("edited-06");
  const queTeDigo = requiredVideo("edited-01");
  const auxilio = requiredVideo("edited-02");
  const torneo = requiredVideo("edited-05");
  const convocatorias = requiredVideo("edited-04");
  const peligro = requiredVideo("edited-03");

  return (
    <section id="edicion" className="px-5 pb-8 pt-4 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionIntro index="03A" eyebrow="Video Editing" title="Video" italic="Editing">
            Piezas editadas o producidas para marcas, creadores y comunidades. El rol va explícito: producción integral, o edición para la marca o el creador.
          </SectionIntro>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <WorkButton item={ponds} size="feature" />
          </Reveal>
          <Reveal delay={0.05}>
            <WorkButton item={ponto} size="standard" />
          </Reveal>
          <Reveal delay={0.1}>
            <WorkButton item={roldan} size="standard" />
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.05}>
            <WorkButton item={optica} size="compact" />
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.1}>
            <WorkButton item={teaser} size="feature" />
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-2xl font-semibold tracking-tight">
              Producción integral · <span className="font-serif italic">Fortius & Víncula</span>
            </h3>
            <p className="max-w-md text-sm text-muted">Guion, grabación y edición de Kristel. Las métricas aparecen solo cuando la captura oficial las trae.</p>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <WorkButton item={queTeDigo} size="feature" />
          </Reveal>
          <Reveal delay={0.06}>
            <WorkButton item={auxilio} size="feature" />
          </Reveal>
          <Reveal>
            <WorkButton item={torneo} size="standard" />
          </Reveal>
          <div className="grid gap-4">
            <Reveal>
              <WorkButton item={convocatorias} size="compact" />
            </Reveal>
            <Reveal delay={0.06}>
              <WorkButton item={peligro} size="compact" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
