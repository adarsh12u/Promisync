import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

/** Closing banner on product pages, with one link to the booking form. */
export function ProductBanner({
  title,
  description,
  href,
  action,
}: {
  title: string;
  description: string;
  href: string;
  action: string;
}) {
  return (
    <section className="py-12 md:py-20">
      <Container>
        <Reveal className="flex flex-col items-start gap-6 rounded-3xl bg-linear-135 from-[#00786f] via-[#005c55] to-[#00332f] p-8 text-white md:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-prose flex-col gap-2">
            <h2 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
              {title}
            </h2>
            <p className="text-pretty text-base leading-7 text-[#d5ebe8]">
              {description}
            </p>
          </div>
          <Button
            href={href}
            size="lg"
            className="shrink-0 bg-white text-[#005c55] hover:bg-[#d5ebe8] focus-visible:ring-white focus-visible:ring-offset-[#005c55]"
          >
            {action}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
