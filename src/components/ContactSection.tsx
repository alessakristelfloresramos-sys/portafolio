import { contact, profile } from "../data/catalog.ts";
import { InstagramIcon, MailIcon, TikTokIcon } from "./icons.tsx";
import { Reveal } from "./ui.tsx";

function EmailAddress({ address }: { address: string }) {
  const at = address.indexOf("@");
  if (at === -1) return address;
  return (
    <>
      {address.slice(0, at)}
      <wbr />
      {address.slice(at)}
    </>
  );
}

const channels = [
  {
    href: contact.instagram.url,
    kicker: "Instagram",
    value: contact.instagram.handle,
    icon: InstagramIcon,
    external: true,
  },
  {
    href: contact.tiktok.url,
    kicker: "TikTok",
    value: contact.tiktok.handle,
    icon: TikTokIcon,
    external: true,
  },
  {
    href: contact.email.url,
    kicker: "Correo",
    value: contact.email.address,
    icon: MailIcon,
    external: false,
  },
];

export function ContactSection() {
  return (
    <section id="contacto" className="px-5 pb-16 pt-4 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="overflow-hidden rounded-[36px] bg-[radial-gradient(800px_320px_at_0%_0%,rgba(156,138,121,0.35),transparent_55%),linear-gradient(160deg,#3a281e,#1e1612_62%)] px-6 py-14 text-ivory shadow-[0_30px_80px_rgba(30,22,18,0.16)] sm:px-10 md:px-14 md:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">05 — Contact</p>
            <h2 className="mt-4 max-w-4xl text-4xl font-bold leading-[0.95] tracking-[-0.045em] sm:text-6xl">
              LET’S CREATE
              <span className="mt-1 block">SOMETHING GREAT</span>
              <span className="mt-1 block font-serif font-medium italic">Together.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-sand sm:text-base">
              {profile.location}. Cuéntame el proyecto por Instagram, TikTok o correo.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const email = channel.kicker === "Correo";
                return (
                  <a
                    key={channel.kicker}
                    href={channel.href}
                    aria-label={`${channel.kicker}: ${channel.value}`}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noreferrer" : undefined}
                    className={`lift flex items-center gap-3 rounded-[22px] bg-ivory px-4 py-4 text-ink ${email ? "sm:col-span-2" : ""}`}
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream">
                      <Icon />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">{channel.kicker}</span>
                      <span className={`mt-0.5 block text-sm font-semibold leading-snug ${email ? "sm:whitespace-nowrap" : ""}`}>
                        {email ? <EmailAddress address={channel.value} /> : channel.value}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
            {contact.whatsapp.publish ? null : (
              <p className="mt-6 text-sm text-sand">WhatsApp: pendiente de confirmación.</p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
