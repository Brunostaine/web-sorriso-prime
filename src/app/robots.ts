import type { MetadataRoute } from "next";

import { SITE } from "@/config/site";

// Fica liberado mesmo sem indexação: se o robots bloqueasse, a prévia do link não
// apareceria nas redes e o Google não chegaria a ler o "noindex" da página.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
