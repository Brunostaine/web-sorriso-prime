import { cn } from "@/lib/utils";
import { buildDentalArch } from "@/utils/build-dental-arch";

import type { RegionId } from "../_constants/treatments";

const { teeth, gumPath } = buildDentalArch();

/** Índice do dente desenhado como vazio quando a região é "Dente ausente". */
const MISSING_TOOTH = 2;

interface DentalArchProps {
  selected: RegionId;
  onSelect: (region: RegionId) => void;
}

// Apoio visual para mouse e toque. Teclado e leitor de tela usam os botões ao lado.
export function DentalArch({ selected, onSelect }: DentalArchProps) {
  return (
    <svg aria-hidden viewBox="0 -12 440 372" className="mx-auto w-full max-w-130">
      <path
        d={gumPath}
        fill="none"
        strokeWidth={96}
        strokeLinecap="round"
        onClick={() => onSelect("gum")}
        className={cn(
          "cursor-pointer transition-colors duration-200 motion-reduce:transition-none",
          selected === "gum" ? "stroke-mint" : "stroke-secondary",
        )}
      />
      {teeth.map((tooth, index) => {
        const region: RegionId = tooth.depth <= 3 ? "back" : "front";
        const isActive = selected === "all" || selected === region;
        const isMissing = selected === "missing" && index === MISSING_TOOTH;

        return (
          <rect
            key={index}
            x={-tooth.width / 2}
            y={-tooth.height / 2}
            width={tooth.width}
            height={tooth.height}
            rx={tooth.width * 0.38}
            strokeWidth={1.5}
            strokeDasharray={isMissing ? "5 4" : undefined}
            transform={`translate(${tooth.x} ${tooth.y}) rotate(${tooth.angle})`}
            onClick={() => onSelect(region)}
            className={cn(
              "cursor-pointer transition-colors duration-200 motion-reduce:transition-none",
              isMissing && "fill-background stroke-primary",
              !isMissing && isActive && "fill-primary stroke-primary",
              !isMissing && !isActive && "fill-card stroke-muted-foreground",
            )}
          />
        );
      })}
    </svg>
  );
}
