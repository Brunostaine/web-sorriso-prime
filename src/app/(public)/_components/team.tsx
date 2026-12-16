import { Reveal } from "@/components/shared/reveal";
import { SectionTitle } from "@/components/shared/section-title";

interface Professional {
  name: string;
  role: string;
  registration: string;
}

const TEAM: Professional[] = [
  {
    name: "Dra. Ana Ribeiro",
    role: "Cirurgiã-dentista · Dentística e Endodontia",
    registration: "Responsável técnica · CRO-DF 00000",
  },
  {
    name: "Dr. Marcos Tavares",
    role: "Cirurgião-dentista · Periodontia e Implantodontia",
    registration: "CRO-DF 00000",
  },
  {
    name: "Dra. Carla Menezes",
    role: "Cirurgiã-dentista · Ortodontia e Prótese Dentária",
    registration: "CRO-DF 00000",
  },
];

export function Team() {
  return (
    <section id="equipe" className="bg-card">
      <div className="container-page section-space space-y-6 md:space-y-10">
        <Reveal>
          <SectionTitle>Quem cuida de você</SectionTitle>
        </Reveal>
        <Reveal>
            <ul className="divide-y border-y">
            {TEAM.map((professional) => (
              <li
                key={professional.name}
                className="grid gap-1.5 py-5 md:grid-cols-3 md:items-center md:gap-6 md:py-7"
              >
                <h3 className="font-heading text-[1.625rem] md:text-2xl xl:text-[2rem]">
                  {professional.name}
                </h3>
                <p className="text-[0.9375rem] font-medium xl:text-base">{professional.role}</p>
                <p className="text-sm text-muted-foreground">{professional.registration}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
