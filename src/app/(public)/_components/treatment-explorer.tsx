"use client";

import { useState } from "react";

import { WhatsappButton } from "@/components/shared/whatsapp-button";
import { Button } from "@/components/ui/button";

import { TREATMENTS, type RegionId } from "../_constants/treatments";
import { DentalArch } from "./dental-arch";

export function TreatmentExplorer() {
  const [selected, setSelected] = useState<RegionId>("back");
  const treatment = TREATMENTS.find((item) => item.id === selected) ?? TREATMENTS[0];

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 xl:grid-cols-[35rem_1fr] xl:gap-24">
      <DentalArch selected={selected} onSelect={setSelected} />
      <div className="space-y-5">
        <div role="group" aria-label="Região da arcada" className="flex flex-wrap gap-2">
          {TREATMENTS.map((item) => (
            <Button
              key={item.id}
              type="button"
              size="pill"
              variant={item.id === selected ? "default" : "outline"}
              aria-pressed={item.id === selected}
              onClick={() => setSelected(item.id)}
              className="h-11 px-4"
            >
              {item.region}
            </Button>
          ))}
        </div>
        <div aria-live="polite" className="border-t pt-5 md:min-h-68">
          <div
            key={treatment.id}
            className="animate-in space-y-5 duration-200 fade-in-0 motion-reduce:animate-none"
          >
            <p className="text-sm font-semibold text-primary">{treatment.specialty}</p>
            <h3 className="font-heading text-[1.625rem] leading-tight md:text-[2rem]">
              {treatment.title}
            </h3>
            <p className="max-w-xl text-muted-foreground">{treatment.description}</p>
            <WhatsappButton
              label="Perguntar no WhatsApp"
              message={treatment.message}
              className="w-full md:w-auto"
            />
          </div>
        </div>
        <p className="text-[0.8125rem] text-muted-foreground">
          Conteúdo informativo. A indicação de tratamento só é feita após exame clínico.
        </p>
      </div>
    </div>
  );
}
