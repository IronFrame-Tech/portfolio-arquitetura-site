import Link from "next/link";
import { Globe2, Share2, MapPin, Mail, Phone } from "lucide-react";
import Container from "@/components/ui/Container";

const sitemap = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#servicos", label: "Serviços" },
  { href: "#processo", label: "Processo" },
];

const support = [
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#faq", label: "FAQ" },
  { href: "#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="bg-surface text-foreground border-t border-border">
      <Container className="pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12 lg:gap-8">
          <div className="flex flex-col gap-5 max-w-sm">
            <span className="font-display text-3xl tracking-wide">
              Seu Escritório
            </span>
            <p className="text-sm text-foreground/60 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua, ut
              enim ad minim veniam.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#"
                aria-label="Instagram"
                className="p-2 rounded-full border border-border hover:border-accent hover:text-accent transition-colors"
              >
                <Globe2 className="size-4" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="p-2 rounded-full border border-border hover:border-accent hover:text-accent transition-colors"
              >
                <Share2 className="size-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.2em] text-foreground/40">
              Navegação
            </span>
            <ul className="flex flex-col gap-3">
              {sitemap.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-foreground/70 hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.2em] text-foreground/40">
              Suporte
            </span>
            <ul className="flex flex-col gap-3">
              {support.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-foreground/70 hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.2em] text-foreground/40">
              Contato
            </span>
            <ul className="flex flex-col gap-3 text-sm text-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="size-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                <span>Rua Exemplo, 000 — Bairro Modelo, Cidade Fictícia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0" strokeWidth={1.5} />
                <span>(00) 0000-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0" strokeWidth={1.5} />
                <span>contato@seuescritorio.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/40">
            © {new Date().getFullYear()} Seu Escritório. Todos os direitos
            reservados.
          </p>
          <p className="text-xs text-foreground/40">
            Projeto de demonstração de portfólio — conteúdo fictício.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-xs text-foreground/40 hover:text-accent transition-colors"
            >
              Política de Privacidade
            </Link>
            <Link
              href="#"
              className="text-xs text-foreground/40 hover:text-accent transition-colors"
            >
              Termos de Uso
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
