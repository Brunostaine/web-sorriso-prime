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
      <Treatments />
      <FirstVisit />
      <Clinic />
      <Team />
      <Faq />
      <VisitUs />
    </>
  );
}
