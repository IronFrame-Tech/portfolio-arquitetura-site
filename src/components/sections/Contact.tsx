"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const info = [
  {
    icon: MapPin,
    label: "Endereço",
    value: "Rua Exemplo, 000 — Bairro Modelo, Cidade Fictícia",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "(00) 0000-0000",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "contato@seuescritorio.com.br",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contato" className="py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <Reveal>
            <SectionHeading
              eyebrow="Contato"
              title="Vamos construir o seu projeto"
              description="Lorem ipsum dolor sit amet consectetur adipiscing elit. Preencha o formulário e nossa equipe entrará em contato em breve."
            />

            <ul className="mt-12 flex flex-col gap-6">
              {info.map((item) => (
                <li key={item.label} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-accent">
                    <item.icon className="size-4" strokeWidth={1.5} />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-wide text-muted">
                      {item.label}
                    </span>
                    <span className="text-foreground">{item.value}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 rounded-sm border border-border bg-surface-muted p-10 text-center">
                <Send className="size-8 text-accent" strokeWidth={1.25} />
                <h3 className="font-display text-2xl text-foreground">
                  Mensagem enviada
                </h3>
                <p className="text-muted leading-relaxed max-w-sm">
                  Lorem ipsum dolor sit amet consectetur adipiscing elit,
                  obrigado pelo contato. Este é um formulário de demonstração.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-6 rounded-sm border border-border bg-surface p-8 sm:p-10"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="text-xs uppercase tracking-wide text-muted"
                    >
                      Nome
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Seu nome"
                      className="border-b border-border bg-transparent py-2 text-foreground placeholder:text-muted/50 focus:border-accent outline-none transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="text-xs uppercase tracking-wide text-muted"
                    >
                      E-mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="seu@email.com"
                      className="border-b border-border bg-transparent py-2 text-foreground placeholder:text-muted/50 focus:border-accent outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="subject"
                    className="text-xs uppercase tracking-wide text-muted"
                  >
                    Assunto
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Sobre o que gostaria de falar?"
                    className="border-b border-border bg-transparent py-2 text-foreground placeholder:text-muted/50 focus:border-accent outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-xs uppercase tracking-wide text-muted"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Conte um pouco sobre o seu projeto"
                    className="resize-none border-b border-border bg-transparent py-2 text-foreground placeholder:text-muted/50 focus:border-accent outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-colors duration-300 hover:bg-accent hover:text-accent-foreground"
                >
                  Enviar Mensagem
                  <Send className="size-4" strokeWidth={1.75} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
