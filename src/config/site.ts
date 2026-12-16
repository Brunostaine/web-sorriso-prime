const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
// A Vercel preenche VERCEL_PROJECT_PRODUCTION_URL sozinha no build.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE = {
  name: "Sorriso Prime",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  // A clínica é fictícia: fora do Google, para ninguém achar que ela existe.
  allowIndexing: false,
  title: "Sorriso Prime | Clínica odontológica",
  description:
    "Conheça os cuidados, o passo a passo da primeira consulta e agende pelo WhatsApp.",
  hours: ["Segunda a sexta, 8h às 19h", "Sábado, 8h às 12h"],
  address: "Brasília, DF",
  whatsappNumber,
  // Telefone só de exemplo na tela. O número real fica apenas no link do WhatsApp.
  phone: "(00) 0000-0000",
  registration: "Sorriso Prime Odontologia. CRO-DF 00000.",
  technicalLead: "Responsável técnica: Dra. Ana Ribeiro, cirurgiã-dentista, CRO-DF 00000.",
  disclaimer: "Projeto de portfólio da Staine Soluções, sem atendimento real. Fotos: Pexels.",
  whatsappLabel: "Agendar pelo WhatsApp",
  whatsappMessage: "Olá! Quero agendar uma consulta.",
} as const;

export const NAV_LINKS = [
  { id: "tratamentos", label: "Tratamentos" },
  { id: "primeira-consulta", label: "Primeira consulta" },
  { id: "a-clinica", label: "A clínica" },
  { id: "equipe", label: "Equipe" },
  { id: "duvidas", label: "Dúvidas" },
] as const;
