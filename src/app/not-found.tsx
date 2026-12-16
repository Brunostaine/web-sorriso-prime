import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <main className="container-page flex flex-1 flex-col items-start justify-center gap-5 py-16">
      <p className="text-sm font-semibold text-primary">{SITE.name}</p>
      <h1 className="font-heading text-[2.5rem] leading-tight md:text-[3.5rem]">
        Esta página não existe.
      </h1>
      <p className="max-w-md text-muted-foreground">
        O endereço pode ter mudado ou sido digitado com algum erro.
      </p>
      <Button asChild size="pill">
        <Link href="/">Voltar ao início</Link>
      </Button>
    </main>
  );
}
