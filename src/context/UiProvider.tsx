import { useCallback, useMemo, useState, type ReactNode } from "react";
import type { CatalogVideo } from "../data/catalog.ts";
import { Lightbox } from "../components/Lightbox.tsx";
import { VideoModal } from "../components/VideoModal.tsx";
import { UiContext, type LightboxItem } from "./ui-context.ts";

export function UiProvider({ children }: { children: ReactNode }) {
  const [video, setVideo] = useState<CatalogVideo | null>(null);
  const [light, setLight] = useState<LightboxItem | null>(null);

  const openVideo = useCallback((item: CatalogVideo) => {
    setLight(null);
    setVideo(item);
  }, []);

  const openLightbox = useCallback((item: LightboxItem) => {
    setVideo(null);
    setLight(item);
  }, []);

  const closeVideo = useCallback(() => setVideo(null), []);
  const closeLightbox = useCallback(() => setLight(null), []);

  const value = useMemo(
    () => ({ video, light, openVideo, openLightbox, closeVideo, closeLightbox }),
    [video, light, openVideo, openLightbox, closeVideo, closeLightbox],
  );

  return (
    <UiContext.Provider value={value}>
      {children}
      <VideoModal />
      <Lightbox />
    </UiContext.Provider>
  );
}
