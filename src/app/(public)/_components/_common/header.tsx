import Link from "next/link";

import { WhatsappButton } from "@/components/shared/whatsapp-button";
import { NAV_LINKS, SITE } from "@/config/site";

import { MobileMenu } from "./mobile-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Link href="/#inicio" className="font-heading text-2xl md:text-[1.75rem]">
          {SITE.name}
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-6 xl:gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`/#${link.id}`}
                  className="text-sm font-medium underline-offset-8 hover:underline xl:text-[0.9375rem]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <WhatsappButton className="hidden md:inline-flex" />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
