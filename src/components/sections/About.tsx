import { Award, Users, Building } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Reveal from "@/components/ui/Reveal";

const highlights = [
  {
    icon: Building,
    title: "Lorem Ipsum",
    description:
      "Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor.",
  },
  {
    icon: Users,
    title: "Dolor Sit",
    description:
      "Incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.",
  },
  {
    icon: Award,
    title: "Amet Consectetur",
    description:
      "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <ImagePlaceholder className="aspect-[3/4] rounded-sm translate-y-8" />
              <ImagePlaceholder className="aspect-[3/4] rounded-sm" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Sobre o Escritório"
              title="Lorem ipsum dolor sit amet consectetur adipiscing elit"
              description="Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
            />

            <p className="mt-6 text-muted leading-relaxed text-pretty">
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {highlights.map((item) => (
                <div key={item.title} className="flex flex-col gap-3">
                  <item.icon
                    className="size-6 text-accent"
                    strokeWidth={1.25}
                  />
                  <h3 className="font-display text-xl text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
