import { TintedPhoto } from "@/components/shared/tinted-photo";
import { WhatsappButton } from "@/components/shared/whatsapp-button";
import { Button } from "@/components/ui/button";
import { SITE } from "@/config/site";

export function Hero() {
  return (
    <section
      id="inicio"
      className="container-page grid items-center gap-10 py-6 md:grid-cols-[1fr_17.5rem] md:gap-8 md:py-12 lg:grid-cols-[1fr_22.5rem] xl:grid-cols-[1fr_28.75rem] xl:gap-20"
    >
      <div className="space-y-5 motion-safe:animate-rise md:space-y-7">
        <p className="text-sm font-semibold text-primary">Clínica odontológica</p>
        <h1 className="font-heading text-[2.875rem] leading-[1.04] tracking-tight md:text-[3.5rem] lg:text-[4.125rem] xl:text-[5.5rem]">
          Odontologia com tempo para <em className="text-primary">ouvir você.</em>
        </h1>
        <p className="max-w-xl text-[1.0625rem] text-muted-foreground md:text-lg">
          Antes de qualquer tratamento, a gente conversa, examina e explica cada passo. Você decide
          sabendo o que vai acontecer.
        </p>
        <div className="flex flex-col gap-3 md:flex-row md:flex-wrap">
          <WhatsappButton />
          <Button
            asChild
            variant="outline"
            size="pill"
            className="border-primary bg-transparent text-primary"
          >
            <a href="#tratamentos">Ver tratamentos</a>
          </Button>
        </div>
        <p className="border-t pt-5 text-sm font-medium text-muted-foreground">
          {SITE.hours.join(". ")}.
        </p>
      </div>
      <TintedPhoto
        src="/images/atendimento.jpg"
        alt="Dentista explicando um tratamento com um modelo de dentes, no consultório."
        sizes="(min-width: 1280px) 460px, (min-width: 1024px) 360px, (min-width: 768px) 280px, 100vw"
        preload
        reveal
        className="h-105 rounded-t-full md:h-115 xl:h-160"
      />
    </section>
  );
}
