import { Reveal } from "@/components/shared/reveal";
import { SectionTitle } from "@/components/shared/section-title";
import { WhatsappButton } from "@/components/shared/whatsapp-button";
import { SITE } from "@/config/site";

export function VisitUs() {
  return (
    <section id="contato" className="bg-foreground text-primary-foreground">
      <div className="container-page section-space grid gap-10 xl:grid-cols-[35rem_1fr] xl:gap-24">
        <Reveal className="space-y-5">
          <SectionTitle className="text-[2.5rem] leading-tight md:text-[3.5rem] md:leading-tight xl:text-[3.5rem]">
            Vamos marcar a sua consulta?
          </SectionTitle>
          <ul className="font-medium text-mint">
            {SITE.hours.map((hour) => (
              <li key={hour}>{hour}</li>
            ))}
          </ul>
          <address className="not-italic">
            {SITE.address}
            {SITE.phone && <span className="block">Telefone {SITE.phone}</span>}
          </address>
          <WhatsappButton className="w-full bg-mint text-foreground hover:bg-mint/85 focus-visible:ring-mint md:w-auto" />
        </Reveal>
        <Reveal className="relative flex min-h-55 items-end justify-center overflow-hidden rounded-md bg-primary p-6 xl:min-h-90">
          <svg
            aria-hidden
            viewBox="0 0 600 360"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 size-full stroke-mint/30"
            fill="none"
          >
            <path d="M-20 90 620 40M-20 250 620 210M120-20 180 380M390-20 340 380" strokeWidth="14" />
            <path d="M-20 170 620 130M250-20 270 380M500-20 540 380" strokeWidth="5" />
            <circle cx="300" cy="170" r="12" className="fill-mint stroke-none" />
          </svg>
          <p className="relative rounded-full bg-foreground px-4 py-1.5 text-sm">Mapa ilustrativo</p>
        </Reveal>
      </div>
    </section>
  );
}
