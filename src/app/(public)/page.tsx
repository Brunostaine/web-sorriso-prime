import { SectionTitle } from "@/components/shared/section-title";

import { Clinic } from "./_components/clinic";
import { Faq } from "./_components/faq";
import { FirstVisit } from "./_components/first-visit";
import { Hero } from "./_components/hero";
import { Team } from "./_components/team";
import { VisitUs } from "./_components/visit-us";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* A arcada interativa entra aqui na próxima fase. */}
      <section id="tratamentos" className="container-page section-space border-t">
        <SectionTitle>O que você quer cuidar?</SectionTitle>
      </section>
      <FirstVisit />
      <Clinic />
      <Team />
      <Faq />
      <VisitUs />
    </>
  );
}
