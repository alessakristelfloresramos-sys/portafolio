import manifestJson from "./manifest.json" with { type: "json" };
import type { Manifest, VideoMetrics } from "./types.ts";

export const manifest = manifestJson as Manifest;

export const profile = manifest.profile;
export const contact = manifest.contact;
export const personal = manifest.strategic_numbers.personal_account;
export const fortius = manifest.strategic_numbers.managed_accounts.fortius_volleyball_club;
export const vincula = manifest.strategic_numbers.managed_accounts.vincula_festival;
export const otherProjects = manifest.strategic_numbers.managed_accounts.other_documented_experience;
export const separationNote = manifest.strategic_numbers.managed_accounts.note;
export const brandSpreads = manifest.design_visual_identity;

export type CatalogVideo = {
  id: string;
  src: string;
  poster: string;
  title: string;
  kicker: string;
  role: string;
  badge: string;
  duration: number;
  client: string;
  metric: string | null;
  tags: string[];
};

export const UGC_FILTERS = [
  "Todos",
  "Haircare",
  "Skincare",
  "Beauty",
  "Experiencia",
  "Unboxing",
  "Eventos",
] as const;

export type UgcFilter = (typeof UGC_FILTERS)[number];

const ugcTags: Record<string, string[]> = {
  "ugc-01": ["Haircare", "Skincare"],
  "ugc-02": ["Haircare"],
  "ugc-03": ["Experiencia"],
  "ugc-04": ["Beauty"],
  "ugc-05": ["Haircare"],
  "ugc-06": ["Beauty"],
  "ugc-07": ["Unboxing"],
  "ugc-08": ["Beauty"],
  "ugc-09": ["Eventos"],
};

export const marqueeItems = [
  "UGC CREATION",
  "SHORT-FORM VIDEO EDITING",
  "VIRAL STRATEGY",
  "COMMUNITY MANAGEMENT",
  "BRAND STORYTELLING",
];

export function asset(path: string) {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\/+/, "")}`;
}

export function formatMetric(metrics: VideoMetrics | null | undefined) {
  if (!metrics) return null;
  const parts: string[] = [];
  if (metrics.views) parts.push(`${metrics.views} vistas`);
  if (metrics.likes) parts.push(`${metrics.likes} likes`);
  if (metrics.comments) parts.push(`${metrics.comments} comentarios`);
  if (metrics.platform) parts.push(metrics.platform);
  return parts.length > 0 ? parts.join(" · ") : null;
}

export function durationLabel(seconds: number) {
  return `${seconds.toFixed(1)}s`;
}

export function compactToNumber(value: string) {
  const match = value.replace(/,/g, "").trim().match(/^([\d.]+)\s*([KMB])?/i);
  if (!match) return 0;
  const amount = Number(match[1]);
  const unit = (match[2] ?? "").toUpperCase();
  if (unit === "K") return amount * 1000;
  if (unit === "M") return amount * 1_000_000;
  if (unit === "B") return amount * 1_000_000_000;
  return amount;
}

function roleBadge(subcategories: string[]) {
  return subcategories.includes("produced")
    ? "Producido, filmado y editado"
    : "Editado para marca/creador";
}

export const ugcVideos: CatalogVideo[] = manifest.videos_ugc.map((video) => ({
  id: video.id,
  src: asset(video.file),
  poster: asset(video.poster),
  title: video.title,
  kicker: video.category,
  role: video.role,
  badge: video.id === "ugc-03" ? "Experiencia · rol por confirmar" : video.category,
  duration: video.duration_s,
  client: video.brand_or_project,
  metric: null,
  tags: ugcTags[video.id] ?? [],
}));

export const editedVideos: CatalogVideo[] = manifest.videos_editing_viralized.map((video) => ({
  id: video.id,
  src: asset(video.file),
  poster: asset(video.poster),
  title: video.title,
  kicker: video.client_or_project,
  role: video.role,
  badge: roleBadge(video.subcategories),
  duration: video.duration_s,
  client: video.client_or_project,
  metric: formatMetric(video.metrics),
  tags: video.subcategories,
}));

export const allVideos = [...ugcVideos, ...editedVideos];

export const featuredUgc = ugcVideos.filter((video) =>
  manifest.videos_ugc.some((item) => item.id === video.id && item.featured),
);

export function videoById(id: string) {
  return allVideos.find((video) => video.id === id);
}

export function videoByFile(file?: string) {
  if (!file) return undefined;
  const src = asset(file);
  return allVideos.find((video) => video.src === src);
}

export function personalMetric(label: string) {
  return personal.metrics.find((item) => item.label === label);
}

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kristel Flores",
  alternateName: [profile.name, profile.full_name],
  jobTitle: profile.roles,
  email: contact.email.address,
  description: profile.bio,
  homeLocation: {
    "@type": "Place",
    name: "Cali, Colombia",
  },
  sameAs: [contact.instagram.url, contact.tiktok.url],
};
