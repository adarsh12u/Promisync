import { Reveal } from "@/components/ui/reveal";

export function SectionIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Reveal className="flex max-w-prose flex-col gap-2">
      <h2 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
        {title}
      </h2>
      <p className="text-pretty text-[15px] leading-6 text-text-secondary">
        {description}
      </p>
    </Reveal>
  );
}
