import { SITE } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container-page space-y-1 py-8 text-sm max-md:pb-28">
        <p className="font-semibold">{SITE.registration}</p>
        <p className="text-muted-foreground">{SITE.technicalLead}</p>
        <p className="text-muted-foreground">{SITE.disclaimer}</p>
      </div>
    </footer>
  );
}
