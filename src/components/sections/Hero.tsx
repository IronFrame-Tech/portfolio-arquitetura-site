"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28 pb-16"
    >
      <ImagePlaceholder
        tone="dark"
        className="absolute inset-0 -z-10"
        label="Seu Escritório — Projeto em Destaque"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 to-background/30" />

      <Container className="flex flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 max-w-3xl"
        >
          <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-accent">
            Estúdio de Arquitetura &amp; Design
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-foreground text-balance">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-xl leading-relaxed text-pretty">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam eaque ipsa
            quae ab illo inventore veritatis.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-4"
        >
          <Button href="#projetos">Ver Projetos</Button>
          <Button href="#contato" variant="outline">
            Fale Conosco
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-3 gap-6 max-w-lg border-t border-foreground/15 pt-8"
        >
          {[
            { value: "12+", label: "Anos de Atuação" },
            { value: "80+", label: "Projetos Entregues" },
            { value: "20+", label: "Prêmios Recebidos" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-display text-3xl text-foreground">
                {stat.value}
              </span>
              <span className="text-xs text-foreground/60 uppercase tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>

      <a
        href="#sobre"
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-foreground/60 hover:text-accent transition-colors animate-bounce"
      >
        <ArrowDown className="size-5" strokeWidth={1.5} />
      </a>
    </section>
  );
}
