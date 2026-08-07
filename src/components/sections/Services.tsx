import {
  Compass,
  PencilRuler,
  Building,
  Sofa,
  TreePine,
  ClipboardCheck,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const services = [
  {
    icon: Compass,
    title: "Arquitetura Residencial",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.",
  },
  {
    icon: Building,
    title: "Arquitetura Comercial",
    description:
      "Ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation.",
  },
  {
    icon: PencilRuler,
    title: "Projetos de Interiores",
    description:
      "Ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor.",
  },
  {
    icon: TreePine,
    title: "Paisagismo",
    description:
      "In reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    icon: ClipboardCheck,
    title: "Consultoria Técnica",
    description:
      "Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia.",
  },
  {
    icon: Sofa,
    title: "Curadoria de Mobiliário",
    description:
      "Deserunt mollit anim id est laborum sed ut perspiciatis unde omnis iste natus.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Serviços"
            title="Soluções completas do conceito à entrega"
            description="Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
            align="center"
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              delay={(index % 3) * 0.1}
              className="bg-background p-10 flex flex-col gap-5 hover:bg-surface-muted transition-colors duration-300"
            >
              <service.icon
                className="size-7 text-accent"
                strokeWidth={1.25}
              />
              <h3 className="font-display text-2xl text-foreground">
                {service.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed text-pretty">
                {service.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
