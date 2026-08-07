"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Building2 } from "lucide-react";
import Container from "@/components/ui/Container";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#servicos", label: "Serviços" },
  { href: "#processo", label: "Processo" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#faq", label: "FAQ" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border shadow-[0_1px_0_0_rgba(0,0,0,0.02)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <Container>
        <nav className="flex items-center justify-between h-20">
          <Link
            href="#top"
            className="flex items-center gap-3 text-foreground"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-accent/40 text-accent">
              <Building2 className="size-4" strokeWidth={1.5} />
            </span>
            <span className="font-display text-2xl tracking-wide">
              Seu Escritório
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-10">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-foreground/80 hover:text-accent transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contato"
            className="hidden lg:inline-flex items-center rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
          >
            Fale Conosco
          </a>

          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-foreground p-2 -mr-2"
          >
            {open ? (
              <X className="size-6" strokeWidth={1.5} />
            ) : (
              <Menu className="size-6" strokeWidth={1.5} />
            )}
          </button>
        </nav>
      </Container>

      <div
        className={`lg:hidden fixed inset-x-0 top-20 bottom-0 bg-background transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <Container className="flex flex-col h-full py-10">
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 border-b border-border font-display text-3xl text-foreground hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-4 text-sm font-medium"
          >
            Fale Conosco
          </a>
        </Container>
      </div>
    </header>
  );
}
