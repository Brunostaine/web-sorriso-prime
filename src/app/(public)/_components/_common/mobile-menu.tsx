"use client";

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
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="pill" className="px-4 lg:hidden">
          Menu
        </Button>
      </SheetTrigger>
      <SheetContent showCloseButton={false} className="p-6">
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
                <SheetClose asChild>
                  <a href={`#${link.id}`} className="block py-4 text-base font-medium">
                    {link.label}
                  </a>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
