import { useState } from "react";
import type { CatImageData } from "../types/cat";

interface CatImageProps {
  cat: CatImageData;
}

export function CatImage({ cat }: CatImageProps) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-[4/3] w-full bg-slate-100">
        {!isImageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center text-slate-500">
            Loading image
          </div>
        )}
        <img
          className={`h-full w-full object-cover transition duration-500 ${
            isImageLoaded ? "opacity-100" : "opacity-0"
          }`}
          src={cat.imageUrl}
          alt={cat.title}
          onLoad={() => setIsImageLoaded(true)}
        />
      </div>
    </div>
  );
}
