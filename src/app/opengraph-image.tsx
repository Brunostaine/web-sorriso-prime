import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { SITE } from "@/config/site";

export const alt = "Sorriso Prime: odontologia com tempo para ouvir você.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagem que aparece quando o link é enviado no WhatsApp ou publicado nas redes.
export default async function OpenGraphImage() {
  const newsreader = await readFile(join(process.cwd(), "src/assets/fonts/newsreader.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0e2a2f",
          color: "#f6f8f7",
          fontFamily: "Newsreader",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>{SITE.name}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.08 }}>
          <span>Odontologia com tempo</span>
          <span>para ouvir você.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#a8dccb" }}>
            Projeto de portfólio da Staine Soluções
          </div>
          <svg width="280" height="50" viewBox="0 0 400 72" fill="none">
            <path d="M8 12C90 76 310 76 392 12" stroke="#a8dccb" strokeWidth="8" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Newsreader", data: newsreader, style: "normal", weight: 400 }] },
  );
}
