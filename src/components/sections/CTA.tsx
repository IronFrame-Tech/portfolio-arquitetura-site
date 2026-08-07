import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function CTA() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-sm bg-foreground px-8 py-16 sm:px-16 sm:py-24 text-center flex flex-col items-center gap-8">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(135deg, currentColor 0, currentColor 1px, transparent 1px, transparent 18px)",
                color: "var(--background)",
              }}
            />
            <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-accent">
              Vamos Conversar
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-background max-w-3xl text-balance">
              Lorem ipsum dolor sit amet consectetur adipiscing elit
            </h2>
            <p className="text-background/60 max-w-xl leading-relaxed text-pretty">
              Sed do eiusmod tempor incididunt ut labore et dolore magna
              aliqua ut enim ad minim veniam quis nostrud exercitation.
            </p>
            <Button
              href="#contato"
              className="!bg-background !text-foreground hover:!bg-accent hover:!text-accent-foreground"
            >
              Iniciar um Projeto
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
