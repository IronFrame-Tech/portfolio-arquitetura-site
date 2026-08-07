import { Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const testimonials = [
  {
    quote:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.",
    name: "Fulano de Tal",
    role: "Cliente Residencial",
  },
  {
    quote:
      "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate.",
    name: "Ciclano da Silva",
    role: "Diretor, Empresa Modelo",
  },
  {
    quote:
      "Velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt.",
    name: "Beltrana Souza",
    role: "Cliente Comercial",
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Depoimentos"
            title="O que dizem sobre nosso trabalho"
            align="center"
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 0.1}
              className="flex flex-col gap-6 rounded-sm border border-border bg-surface p-8"
            >
              <Quote
                className="size-8 text-accent/50"
                strokeWidth={1}
                fill="currentColor"
              />
              <p className="text-foreground/80 leading-relaxed text-pretty">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-auto flex flex-col pt-4 border-t border-border">
                <span className="font-display text-lg text-foreground">
                  {testimonial.name}
                </span>
                <span className="text-sm text-muted">{testimonial.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
