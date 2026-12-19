export type VideoMetrics = {
  platform: string;
  views?: string;
  likes?: string;
  comments?: string;
  published?: string;
  source?: string;
  note?: string;
};

export type UgcVideo = {
  order: number;
  id: string;
  file: string;
  poster: string;
  title: string;
  category: string;
  brand_or_project: string;
  role: string;
  duration_s: number;
  featured: boolean;
  drive_id: string;
};

export type EditedVideo = {
  order: number;
  id: string;
  file: string;
  poster: string;
  title: string;
  subcategories: string[];
  client_or_project: string;
  role: string;
  metrics: VideoMetrics | null;
  duration_s: number;
  drive_id: string;
};

export type MetricCard = {
  label: string;
  value: string;
  detail: string;
};

export type FortiusVideo = {
  title: string;
  published: string;
  views: string;
  likes: string;
  mp4_available: boolean;
  file?: string;
};

export type VinculaReel = {
  title: string;
  published: string;
  likes: string;
  comments: string;
  role: string;
  file?: string;
};

export type Manifest = {
  project: string;
  version: string;
  profile: {
    name: string;
    full_name: string;
    headline: string;
    home_title: string;
    roles: string[];
    roles_line: string;
    bio: string;
    location: string;
    focus: string;
    cover_photo: {
      file: string;
      width: number;
      height: number;
      source: string;
      rules: string;
    };
  };
  strategic_numbers: {
    personal_account: {
      accounts: { tiktok: string; instagram: string };
      source: string;
      metrics: MetricCard[];
    };
    managed_accounts: {
      fortius_volleyball_club: {
        account: string;
        platform: string;
        role: string;
        period: string;
        captured: string;
        totals: {
          videos: number;
          views: string;
          likes: string;
          avg_views_per_video: string;
          like_view_ratio: string;
        };
        videos: FortiusVideo[];
        evidence: string;
      };
      vincula_festival: {
        account: string;
        platform: string;
        role: string;
        period: string;
        captured: string;
        totals: { reels: number; likes: string; comments: string };
        reels: VinculaReel[];
        evidence: string;
      };
      other_documented_experience: Array<{
        name: string;
        detail: string;
        assets?: string[];
      }>;
      note: string;
    };
  };
  design_visual_identity: Array<{ file: string; source: string }>;
  videos_ugc: UgcVideo[];
  videos_editing_viralized: EditedVideo[];
  contact: {
    instagram: { handle: string; url: string };
    tiktok: { handle: string; url: string; note?: string };
    email: { address: string; url: string };
    whatsapp: { status: string; publish: boolean; instruction: string };
  };
};
