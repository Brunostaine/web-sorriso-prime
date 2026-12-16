# Sorriso Prime

Landing page para uma clínica odontológica. **Projeto de portfólio da [Staine Soluções](https://github.com/Brunostaine): a clínica é fictícia e não há atendimento real.**

**No ar:** https://web-sorriso-prime.vercel.app · [English](#english)

![Abertura da página, com o título "Odontologia com tempo para ouvir você" e a foto de uma dentista](.github/preview.png)

## O que a página faz

- **Arcada interativa:** a pessoa escolhe uma região e o botão abre o WhatsApp com a mensagem já citando o assunto.
- **Linha do sorriso:** uma curva desenhada conforme a rolagem, com entradas suaves nas seções.
- **Acessibilidade:** funciona por teclado e respeita a opção de movimento reduzido.
- **Regras do setor:** textos escritos considerando as regras de publicidade do Conselho Federal de Odontologia.
- **Pronta para publicar:** prévia de link, sitemap, política de privacidade e cabeçalhos de segurança.

A página está fora dos buscadores de propósito, por ser uma clínica fictícia.

## Medições

Lighthouse no site publicado, em 16/12/2026. O resultado varia de uma medição para outra.

| | Celular | Computador |
|---|---|---|
| Desempenho | 87 a 95 | 100 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |

## Tecnologias

Next.js, React, TypeScript, Tailwind CSS, shadcn/ui e Motion, hospedado na Vercel.

## Como rodar

```bash
npm install
npm run dev
```

Para os botões abrirem a conversa com um número, crie o arquivo `.env.local`:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=55DDDNUMERO
```

## Créditos

Fotos: [Pexels](https://www.pexels.com). Fontes: Newsreader e Manrope (SIL Open Font License).

---

## English

Landing page for a dental clinic. **A portfolio project by Staine Soluções: the clinic is fictional and no real care is provided.** The page is written in Brazilian Portuguese.

**Live:** https://web-sorriso-prime.vercel.app

- **Interactive dental arch:** pick a region and the button opens WhatsApp with a message about that topic.
- **Smile line:** a curve drawn on scroll, with gentle section reveals.
- **Accessibility:** keyboard friendly and respects reduced motion.
- **Industry rules:** copy written with the Brazilian Federal Council of Dentistry advertising rules in mind.
- **Ready to publish:** link preview, sitemap, privacy policy and security headers.

The page is intentionally hidden from search engines because the clinic is fictional.

Built with Next.js, React, TypeScript, Tailwind CSS, shadcn/ui and Motion, hosted on Vercel. To run it, use `npm install` and `npm run dev`; set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to choose the WhatsApp number.
