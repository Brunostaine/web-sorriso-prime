import Link from "next/link";

import { SITE } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container-page space-y-1 py-8 text-sm max-md:pb-28">
        <p className="font-semibold">{SITE.registration}</p>
        <p className="text-muted-foreground">{SITE.technicalLead}</p>
        <p className="text-muted-foreground">{SITE.disclaimer}</p>
        <Link href="/politica-de-privacidade" className="inline-block py-2 underline underline-offset-4">
          Política de privacidade
        </Link>
      </div>
    </footer>
  );
}
