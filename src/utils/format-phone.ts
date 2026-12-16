// Recebe o número com o código do país (55) e devolve no formato (00) 00000-0000.
export function formatPhone(number: string) {
  const match = number.replace(/\D/g, "").match(/^55(\d{2})(\d{4,5})(\d{4})$/);

  return match ? `(${match[1]}) ${match[2]}-${match[3]}` : "";
}
