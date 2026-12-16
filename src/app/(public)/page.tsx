import { SmileLine } from "@/components/shared/smile-line";

import { Clinic } from "./_components/clinic";
import { Faq } from "./_components/faq";
import { FirstVisit } from "./_components/first-visit";
import { Hero } from "./_components/hero";
import { Team } from "./_components/team";
import { Treatments } from "./_components/treatments";
import { VisitUs } from "./_components/visit-us";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SmileLine />
      <Treatments />
      <SmileLine />
      <FirstVisit />
      <SmileLine />
      <Clinic />
      <Team />
      <Faq />
      <VisitUs />
    </>
  );
}
