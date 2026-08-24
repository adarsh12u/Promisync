import { Container, Section, SectionHeader } from "@/components/ui/section";
import { ProcessTimeline } from "@/components/svg/process-timeline";
import { Reveal } from "@/components/ui/reveal";

export function ProcessSection() {
  return (
    <Section tone="dark" grid>
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="How we work"
            title="From idea to impact."
            description="A clear path from first conversation to production — and beyond."
            align="center"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <ProcessTimeline />
        </Reveal>
      </Container>
    </Section>
  );
}
