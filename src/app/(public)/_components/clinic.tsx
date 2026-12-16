import { Reveal } from "@/components/shared/reveal";
import { SectionTitle } from "@/components/shared/section-title";
import { TintedPhoto } from "@/components/shared/tinted-photo";

const HIGHLIGHTS = [
  "Hora marcada, com intervalo entre um paciente e outro.",
  "Antes de começar, você vê na tela o que vai ser feito.",
  "Instrumental esterilizado, embalado e identificado.",
  "Entrada e consultório sem degraus.",
];

export function Clinic() {
  return (
    <section
      id="a-clinica"
      className="container-page section-space grid items-center gap-8 md:grid-cols-[20rem_1fr] xl:grid-cols-[40rem_1fr] xl:gap-24"
    >
      <Reveal>
        <TintedPhoto
          src="/images/sala.jpg"
          alt="Sala de atendimento da clínica, iluminada e sem pacientes."
          sizes="(min-width: 1280px) 640px, (min-width: 768px) 320px, 100vw"
          className="h-75 md:h-130 xl:h-140"
        />
      </Reveal>
      <Reveal className="space-y-5">
        <SectionTitle className="xl:text-[2.75rem] xl:leading-tight">
          Um consultório pensado para quem tem receio de dentista
        </SectionTitle>
        <ul className="divide-y border-t">
          {HIGHLIGHTS.map((highlight) => (
            <li key={highlight} className="py-4 font-medium">
              {highlight}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
