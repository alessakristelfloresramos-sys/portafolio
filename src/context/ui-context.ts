import { createContext } from "react";
import type { CatalogVideo } from "../data/catalog.ts";

export type LightboxItem = {
  src: string;
  alt: string;
  caption: string;
};

export type UiContextValue = {
  video: CatalogVideo | null;
  light: LightboxItem | null;
  openVideo: (video: CatalogVideo) => void;
  openLightbox: (item: LightboxItem) => void;
  closeVideo: () => void;
  closeLightbox: () => void;
};

export const UiContext = createContext<UiContextValue | null>(null);
