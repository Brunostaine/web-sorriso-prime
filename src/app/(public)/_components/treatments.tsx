import { Reveal } from "@/components/shared/reveal";
import { SectionTitle } from "@/components/shared/section-title";

import { TreatmentExplorer } from "./treatment-explorer";

export function Treatments() {
  return (
    <section id="tratamentos" className="container-page section-space space-y-7 md:space-y-12">
      <Reveal className="max-w-2xl space-y-3">
        <SectionTitle>O que você quer cuidar?</SectionTitle>
        <p className="text-muted-foreground">
          Escolha uma região da arcada para saber mais sobre os cuidados ligados a ela.
        </p>
      </Reveal>
      <Reveal>
        <TreatmentExplorer />
      </Reveal>
    </section>
  );
}
