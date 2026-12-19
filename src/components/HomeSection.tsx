import { motion, useReducedMotion } from "framer-motion";
import {
  allVideos,
  asset,
  contact,
  fortius,
  marqueeItems,
  personalMetric,
  profile,
} from "../data/catalog.ts";
import { ArrowIcon } from "./icons.tsx";
import { CountUp } from "./ui.tsx";

const ease = [0.22, 1, 0.36, 1] as const;

function MarqueeGroup() {
  return (
    <div className="flex items-center py-4 pr-0">
      {Array.from({ length: 4 }, (_, copy) =>
        marqueeItems.map((item) => (
          <span key={`${copy}-${item}`} className="flex items-center text-[11px] font-semibold tracking-[0.18em] sm:text-xs">
            {item}
            <span className="mx-5 text-sand/80 sm:mx-7">+</span>
          </span>
        )),
      )}
    </div>
  );
}

export function HomeSection() {
  const reduce = useReducedMotion() === true;
  const personalViews = personalMetric("Vistas en un solo video");
  const stats = [
    personalViews
      ? {
          value: personalViews.value,
          label: "Vistas video personal",
          href: "#personal",
          hint: personalViews.detail,
        }
      : null,
    {
      value: fortius.totals.views,
      label: "Vistas Fortius TikTok",
      href: "#fortius",
      hint: `${fortius.period}. Captura ${fortius.captured}.`,
    },
    {
      value: String(allVideos.length),
      label: "Videos reales reproducibles",
      href: "#ugc",
      hint: "Archivos MP4 incluidos en este sitio.",
    },
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section id="inicio">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-28 md:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:pt-32">
        <motion.div
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={reduce ? undefined : { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } }}
        >
          <motion.p
            variants={reduce ? undefined : { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
            className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted shadow-sm sm:text-[11px]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-chocolate" />
            {profile.headline}
          </motion.p>
          <motion.h1
            variants={reduce ? undefined : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
            className="mt-5 text-[3.3rem] font-extrabold leading-[0.84] tracking-[-0.055em] text-ink sm:text-7xl lg:text-[5.3rem]"
          >
            KRISTEL
            <span className="mt-1 block font-serif text-[0.78em] font-medium italic tracking-normal text-chocolate">Flores</span>
          </motion.h1>
          <motion.p
            variants={reduce ? undefined : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
            className="mt-6 max-w-md border-l-2 border-chocolate pl-4 text-[12px] font-semibold uppercase leading-6 tracking-[0.12em]"
          >
            {profile.roles.map((role, index) => (
              <span key={role}>
                {index > 0 ? <span className="mx-1.5 text-taupe">|</span> : null}
                {role}
              </span>
            ))}
          </motion.p>
          <motion.p
            variants={reduce ? undefined : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
            className="mt-5 max-w-xl text-sm font-light leading-relaxed text-muted sm:text-[15px]"
          >
            {profile.bio}
          </motion.p>
          <motion.div
            variants={reduce ? undefined : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <a className="btn btn-dark w-full sm:w-auto" href="#ugc">
              Ver mis videos
              <ArrowIcon />
            </a>
            <a className="btn btn-light w-full sm:w-auto" href="#resultados">
              Resultados medibles
            </a>
          </motion.div>
          <motion.div
            variants={reduce ? undefined : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
            className="mt-6 grid grid-cols-3 gap-2 sm:gap-3"
          >
            {stats.map((stat) => (
              <a key={stat.label} href={stat.href} title={stat.hint} className="glass lift rounded-2xl px-2.5 py-3 sm:px-4">
                <CountUp value={stat.value} className="block text-[1.35rem] font-bold leading-none tracking-tight tabular-nums sm:text-3xl" />
                <span className="mt-2 block text-[10px] leading-snug text-muted sm:text-xs">{stat.label}</span>
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.figure
          initial={reduce ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.18, ease }}
          className="relative mx-auto w-full overflow-x-clip"
        >
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle,rgba(229,216,197,0.95),transparent_68%)] blur-2xl" />
          <div className="portrait-frame mx-auto">
            <div className="rounded-[32px] bg-white/80 p-2 shadow-[0_30px_70px_rgba(58,40,30,0.16)] ring-1 ring-white">
              <img
                src={asset(profile.cover_photo.file)}
                width={profile.cover_photo.width}
                height={profile.cover_photo.height}
                alt="Kristel Flores en Cali. Fotografía natural de presentación, con el fondo original intacto."
                className="block h-auto w-full rounded-[24px]"
                fetchPriority="high"
              />
            </div>
            <figcaption className="mt-4 flex justify-end">
              <div className="max-w-full rounded-2xl bg-ink px-4 py-3 text-right text-ivory shadow-[0_16px_36px_rgba(30,22,18,0.2)]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em]">{profile.location}</p>
                <p className="mt-1 text-sm">
                  <a className="hover:text-sand" href={contact.tiktok.url} target="_blank" rel="noreferrer">
                    {contact.tiktok.handle}
                  </a>
                  <span className="mx-1.5 text-taupe">·</span>
                  <a className="hover:text-sand" href={contact.instagram.url} target="_blank" rel="noreferrer">
                    {contact.instagram.handle}
                  </a>
                </p>
              </div>
            </figcaption>
          </div>
        </motion.figure>
      </div>

      <p className="sr-only">
        Franja de servicios: UGC creation, short-form video editing, viral strategy, community management y brand storytelling.
      </p>
      <div className="marquee" data-marquee="right">
        <div className="marquee-track" data-marquee-track aria-hidden="true">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
    </section>
  );
}
