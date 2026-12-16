import { formatPhone } from "@/utils/format-phone";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

export const SITE = {
  name: "Sorriso Prime",
  title: "Sorriso Prime | Clínica odontológica",
  description:
    "Conheça os cuidados, o passo a passo da primeira consulta e agende pelo WhatsApp.",
  hours: ["Segunda a sexta, 8h às 19h", "Sábado, 8h às 12h"],
  address: "Brasília, DF",
  whatsappNumber,
  phone: formatPhone(whatsappNumber),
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
