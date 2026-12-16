import type { Metadata } from "next";

import { WhatsappButton } from "@/components/shared/whatsapp-button";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "O que acontece com os seus dados quando você visita o site Sorriso Prime.",
  alternates: { canonical: "/politica-de-privacidade" },
};

interface PolicySection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

const UPDATED_AT = "16 de dezembro de 2026";

const SECTIONS: PolicySection[] = [
  {
    title: "Quem responde pelos dados",
    paragraphs: [
      "A Staine Soluções é a responsável por este site. A clínica Sorriso Prime é fictícia: o site é um projeto de portfólio e não há atendimento real.",
    ],
  },
  {
    title: "O que este site não faz",
    paragraphs: [
      "Não tem formulário nem cadastro, não usa cookies e não tem ferramenta de estatística ou de publicidade.",
    ],
  },
  {
    title: "Registros de acesso",
    paragraphs: [
      "A empresa que hospeda o site, a Vercel, registra automaticamente dados técnicos de cada acesso, como endereço IP, data e hora, página aberta e tipo de navegador. Eles servem para entregar a página e protegê-la contra abusos, com base no legítimo interesse (art. 7º, IX, da Lei 13.709/2018, a LGPD).",
      "Os servidores podem estar fora do Brasil, e o prazo de guarda desses registros segue a política da Vercel.",
    ],
  },
  {
    title: "Conversa pelo WhatsApp",
    paragraphs: [
      "O botão abre o WhatsApp, um serviço da Meta, com uma mensagem pronta. Nada é enviado até você tocar em enviar, e o uso do aplicativo segue a política de privacidade dele.",
      "Se você enviar, receberemos o seu número, o nome do seu perfil e o que escrever. Usamos esses dados só para responder, pelo tempo necessário para isso. Como não há atendimento real, não envie informações sobre a sua saúde.",
    ],
  },
  {
    title: "Compartilhamento",
    paragraphs: [
      "Não vendemos os seus dados. Eles passam apenas pelos serviços citados acima, a hospedagem e o WhatsApp.",
    ],
  },
  {
    title: "Seus direitos",
    paragraphs: [
      "Pela LGPD (art. 18), você pode pedir, sem custo:",
    ],
    items: [
      "a confirmação de que tratamos dados seus e o acesso a eles;",
      "a correção de dados incompletos, inexatos ou desatualizados;",
      "a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;",
      "a portabilidade dos dados;",
      "a eliminação dos dados tratados com o seu consentimento e a revogação dele;",
      "a informação sobre com quem os dados foram compartilhados;",
      "a informação sobre a possibilidade de não consentir e o que acontece nesse caso.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <article className="container-page section-space">
      <div className="max-w-2xl space-y-10">
        <header className="space-y-3">
          <h1 className="font-heading text-[2.5rem] leading-tight md:text-[3.5rem]">
            Política de privacidade
          </h1>
          <p className="text-sm text-muted-foreground">Atualizada em {UPDATED_AT}.</p>
        </header>

        {SECTIONS.map((section) => (
          <section key={section.title} className="space-y-3 border-t pt-6">
            <h2 className="font-heading text-[1.625rem]">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-muted-foreground">
                {paragraph}
              </p>
            ))}
            {section.items && (
              <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="space-y-4 border-t pt-6">
          <h2 className="font-heading text-[1.625rem]">Fale com a gente</h2>
          <p className="text-muted-foreground">
            Para exercer um direito ou tirar uma dúvida sobre os seus dados, chame pelo WhatsApp. Você
            também pode reclamar à Agência Nacional de Proteção de Dados (ANPD).
          </p>
          <WhatsappButton
            label="Falar sobre privacidade"
            message="Olá! Tenho um pedido sobre os meus dados pessoais."
            className="w-full md:w-auto"
          />
        </section>
      </div>
    </article>
  );
}
