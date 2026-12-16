import { Reveal } from "@/components/shared/reveal";
import { SectionTitle } from "@/components/shared/section-title";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Question {
  question: string;
  answer: string;
}

const QUESTIONS: Question[] = [
  {
    question: "O tratamento dói?",
    answer:
      "Usamos anestesia local quando o procedimento pede. Se sentir desconforto, você avisa e a gente para.",
  },
  {
    question: "Vocês atendem crianças?",
    answer:
      "A primeira consulta é com um clínico geral, que avalia a criança e, se for preciso, encaminha a um odontopediatra.",
  },
  {
    question: "Aceitam convênio?",
    answer: "Alguns. Envie o nome do seu pelo WhatsApp para confirmar.",
  },
  {
    question: "Como remarco um horário?",
    answer: "Avise pelo WhatsApp, de preferência com um dia de antecedência.",
  },
];

export function Faq() {
  return (
    <section
      id="duvidas"
      className="container-page section-space grid gap-7 xl:grid-cols-[22.5rem_1fr] xl:gap-24"
    >
      <Reveal>
        <SectionTitle>Dúvidas comuns</SectionTitle>
      </Reveal>
      <Reveal>
        <Accordion type="single" collapsible defaultValue={QUESTIONS[0].question} className="border-y">
          {QUESTIONS.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger className="items-center py-5 text-[1.0625rem] font-semibold hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
