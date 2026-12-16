import Image from "next/image";

import { cn } from "@/lib/utils";

interface TintedPhotoProps {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  /** Revela a foto de baixo para cima ao carregar a página. */
  reveal?: boolean;
  className?: string;
}

// Todas as fotos recebem o mesmo tom, para parecerem do mesmo ensaio.
export function TintedPhoto({ src, alt, sizes, preload, reveal, className }: TintedPhotoProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-md bg-secondary", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-primary/12 mix-blend-multiply" />
      {reveal && (
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-background motion-safe:block motion-safe:animate-curtain"
        />
      )}
    </div>
  );
}
