export type RegionId = "back" | "front" | "gum" | "all" | "missing";

export interface Treatment {
  id: RegionId;
  region: string;
  specialty: string;
  title: string;
  description: string;
  message: string;
}

export const TREATMENTS: Treatment[] = [
  {
    id: "back",
    region: "Dentes do fundo",
    specialty: "Endodontia e Dentística",
    title: "Restauração e canal",
    description:
      "Dor ao mastigar ou sensibilidade ao frio e ao quente podem ter várias causas. O exame mostra qual é a sua.",
    message: "Olá! Quero agendar uma consulta para avaliar os dentes do fundo.",
  },
  {
    id: "front",
    region: "Dentes da frente",
    specialty: "Dentística",
    title: "Facetas e clareamento",
    description:
      "Cor e formato podem ser cuidados de maneiras diferentes. Na consulta, explicamos as opções e os limites de cada uma.",
    message: "Olá! Quero agendar uma consulta sobre os dentes da frente.",
  },
  {
    id: "gum",
    region: "Gengiva",
    specialty: "Periodontia",
    title: "Cuidado com a gengiva",
    description:
      "Sangramento ao escovar é um sinal que merece atenção. A gengiva sustenta os dentes e precisa ser examinada.",
    message: "Olá! Quero agendar uma consulta sobre a minha gengiva.",
  },
  {
    id: "all",
    region: "Arcada toda",
    specialty: "Ortodontia",
    title: "Aparelhos e alinhadores",
    description:
      "Dentes apinhados ou mordida desalinhada pedem planejamento. O tipo de aparelho depende do seu caso.",
    message: "Olá! Quero agendar uma consulta sobre alinhamento dos dentes.",
  },
  {
    id: "missing",
    region: "Dente ausente",
    specialty: "Implantodontia e Prótese Dentária",
    title: "Implante e prótese",
    description:
      "Há mais de uma forma de repor um dente. O exame mostra quais são possíveis para você.",
    message: "Olá! Quero agendar uma consulta sobre um dente que está faltando.",
  },
];
