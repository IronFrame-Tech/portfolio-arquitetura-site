import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const steps = [
  {
    number: "01",
    title: "Briefing e Diagnóstico",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.",
  },
  {
    number: "02",
    title: "Estudo Preliminar",
    description:
      "Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.",
  },
  {
    number: "03",
    title: "Anteprojeto",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
  },
  {
    number: "04",
    title: "Projeto Executivo",
    description:
      "Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit.",
  },
  {
    number: "05",
    title: "Acompanhamento de Obra",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
  },
];

export default function Process() {
  return (
    <section id="processo" className="py-24 sm:py-32 bg-surface-muted">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Processo de Trabalho"
            title="Como transformamos ideias em espaços"
            description="Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
        </Reveal>

        <div className="mt-16 flex flex-col">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <div className="grid grid-cols-[auto_1fr] sm:grid-cols-[120px_1fr] gap-6 sm:gap-10 py-8 border-t border-border last:border-b items-start">
                <span className="font-display text-4xl sm:text-5xl text-accent/60">
                  {step.number}
                </span>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
                  <h3 className="font-display text-2xl text-foreground shrink-0 sm:w-64">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed max-w-xl text-pretty">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
