import { Footer } from "./_components/_common/footer";
import { Header } from "./_components/_common/header";
import { MobileWhatsappBar } from "./_components/_common/mobile-whatsapp-bar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-3"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileWhatsappBar />
    </>
  );
}
