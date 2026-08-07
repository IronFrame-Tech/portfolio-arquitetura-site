import { Building2, Home, Landmark, Warehouse } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

const projects = [
  {
    icon: Home,
    title: "Residência Lorem",
    category: "Residencial",
    year: "2024",
  },
  {
    icon: Building2,
    title: "Edifício Ipsum",
    category: "Comercial",
    year: "2023",
  },
  {
    icon: Landmark,
    title: "Instituto Dolor",
    category: "Institucional",
    year: "2023",
  },
  {
    icon: Warehouse,
    title: "Galpão Sit Amet",
    category: "Industrial",
    year: "2022",
  },
  {
    icon: Home,
    title: "Casa Consectetur",
    category: "Residencial",
    year: "2022",
  },
  {
    icon: Building2,
    title: "Torre Adipiscing",
    category: "Comercial",
    year: "2021",
  },
];

export default function Projects() {
  return (
    <section id="projetos" className="py-24 sm:py-32 bg-surface-muted">
      <Container>
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 mb-16">
            <SectionHeading
              eyebrow="Projetos"
              title="Uma seleção de trabalhos recentes"
              description="Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."
            />
            <Button href="#contato" variant="outline" className="shrink-0">
              Ver Todos os Projetos
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 3) * 0.1}>
              <a href="#contato" className="group flex flex-col gap-4">
                <div className="overflow-hidden rounded-sm">
                  <ImagePlaceholder
                    icon={project.icon}
                    className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-xl text-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-sm text-muted">
                      {project.category}
                    </span>
                  </div>
                  <span className="text-sm text-muted">{project.year}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
