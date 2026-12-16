"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_LINKS, SITE } from "@/config/site";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const targetRef = useRef<string | null>(null);

  function handleLinkClick(event: React.MouseEvent, id: string) {
    // Fora da página inicial a seção não existe aqui: o link navega normalmente.
    if (!document.getElementById(id)) return setIsOpen(false);

    event.preventDefault();
    targetRef.current = id;
    setIsOpen(false);
  }

  // A rolagem só começa depois que o menu fecha. Antes disso, a trava de rolagem a interrompe.
  function handleCloseAutoFocus(event: Event) {
    const id = targetRef.current;
    if (!id) return;

    targetRef.current = null;
    event.preventDefault();

    const section = document.getElementById(id);
    section?.setAttribute("tabindex", "-1");
    section?.focus({ preventScroll: true });
    section?.scrollIntoView();
    history.pushState(null, "", `#${id}`);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="pill" className="px-4 lg:hidden">
          Menu
        </Button>
      </SheetTrigger>
      <SheetContent
        showCloseButton={false}
        onCloseAutoFocus={handleCloseAutoFocus}
        className="p-6"
      >
        <div className="flex items-center justify-between">
          <SheetTitle className="text-2xl font-normal">{SITE.name}</SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="pill" className="px-4">
              Fechar
            </Button>
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">Seções da página</SheetDescription>
        <nav aria-label="Principal">
          <ul className="divide-y border-y">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`/#${link.id}`}
                  onClick={(event) => handleLinkClick(event, link.id)}
                  className="block py-4 text-base font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
