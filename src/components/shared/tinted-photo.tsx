import Image from "next/image";

import { cn } from "@/lib/utils";

interface TintedPhotoProps {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}

// Todas as fotos recebem o mesmo tom, para parecerem do mesmo ensaio.
export function TintedPhoto({ src, alt, sizes, preload, className }: TintedPhotoProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-md bg-secondary", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-primary/12 mix-blend-multiply" />
    </div>
  );
}
