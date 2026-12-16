import { Reveal } from "@/components/shared/reveal";
import { SectionTitle } from "@/components/shared/section-title";
import { STAGGER_DELAY } from "@/lib/motion";

interface Step {
  title: string;
  description: string;
}

const STEPS: Step[] = [
  { title: "Conversa", description: "Você conta o que sente, o seu histórico e o que espera." },
  {
    title: "Exame",
    description: "Olhamos dentes, gengiva e mordida. Se for preciso, pedimos radiografia.",
  },
  { title: "Explicação", description: "Mostramos o que encontramos e quais são as opções." },
  { title: "Plano", description: "Você leva o plano por escrito e decide com calma." },
];

export function FirstVisit() {
  return (
    <section id="primeira-consulta" className="bg-card">
      <div className="container-page section-space space-y-8 md:space-y-14">
        <Reveal>
          <SectionTitle>O que acontece na primeira consulta</SectionTitle>
        </Reveal>
        <ol className="grid gap-7 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * STAGGER_DELAY} className="space-y-2 border-t border-primary pt-3">
                <span aria-hidden className="block font-heading text-[2.75rem] text-primary">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-[0.9375rem] text-muted-foreground">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
