import { NAV_LINKS, SITE } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <section id="inicio" className="container-page py-24">
        <h1 className="font-heading text-5xl md:text-7xl">{SITE.name}</h1>
        <p className="mt-4 text-muted-foreground">Página em construção.</p>
      </section>
      {NAV_LINKS.map((link) => (
        <section key={link.id} id={link.id} className="container-page min-h-[60vh] border-t py-16">
          <h2 className="font-heading text-4xl">{link.label}</h2>
        </section>
      ))}
    </>
  );
}
