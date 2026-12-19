import { profile } from "../data/catalog.ts";

export function Footer() {
  return (
    <footer className="px-5 pb-10 text-center">
      <p className="text-xs font-semibold tracking-[0.2em]">KRISTEL FLORES</p>
      <p className="mt-2 text-sm text-muted">{profile.full_name}</p>
      <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-muted">{profile.focus}</p>
      <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-taupe">{profile.location}</p>
    </footer>
  );
}
