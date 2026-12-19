import type { CatalogVideo } from "../data/catalog.ts";
import { useHoverPreview } from "../hooks/useHoverPreview.ts";
import { PlayIcon } from "./icons.tsx";

export function PosterFrame({ item }: { item: CatalogVideo }) {
  const preview = useHoverPreview();

  return (
    <div className="phone" onMouseEnter={preview.start} onMouseLeave={preview.stop}>
      <div className="screen">
        <img src={item.poster} alt="" className="absolute inset-0 h-full w-full object-contain" />
        {preview.on ? (
          <video
            ref={preview.ref}
            className="absolute inset-0 z-[1] h-full w-full object-contain"
            src={item.src}
            poster={item.poster}
            muted
            playsInline
            loop
            preload="none"
          />
        ) : null}
        <span className="island" />
        <span className={`play-orb ${preview.on ? "opacity-0" : "opacity-100"}`}>
          <PlayIcon className="ml-0.5 h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
