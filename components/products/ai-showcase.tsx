import type { Product } from "@/content/products";
import { coverColours } from "@/content/kissa-occasions";
import { BookCover } from "@/components/products/book-cover";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

const stepLabel = "text-sm font-semibold text-[#80d5cb]";

/** Dark section that walks through one brief becoming a chosen design. */
export function AiShowcase({ ai }: { ai: Product["ai"] }) {
  const { brief, concepts, chosen, approvals } = ai.example;

  return (
    <section
      id="ai"
      className="border-b border-border bg-linear-160 from-[#0a3631] to-[#041614] py-12 text-white md:py-20"
    >
      <Container className="flex flex-col gap-8 md:gap-12">
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 className="text-balance text-[28px] font-semibold leading-[34px] tracking-[-0.5px] md:text-[40px] md:leading-[46px] md:tracking-[-1px] lg:col-span-6">
            {ai.title}
          </h2>
          <p className="max-w-prose text-pretty text-base leading-7 text-[#d5ebe8] lg:col-span-6">
            {ai.description}
          </p>
        </Reveal>

        <Reveal className="overflow-hidden rounded-3xl border border-white/15 bg-white/5">
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col gap-5 border-b border-white/15 p-6 md:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
              <h3 className={stepLabel}>1. Your brief</h3>
              <dl className="flex flex-col">
                {brief.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex flex-col gap-0.5 border-t border-white/15 py-3 first:border-t-0 first:pt-0"
                  >
                    <dt className="text-[13px] leading-5 text-[#a9c9c4]">
                      {label}
                    </dt>
                    <dd className="text-base font-semibold leading-6">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col gap-5 p-6 md:p-8 lg:col-span-8">
              <h3 className={stepLabel}>2. Design concepts</h3>
              <ul className="grid grid-cols-3 gap-3 md:gap-8">
                {concepts.map((concept, index) => (
                  <li key={concept.layout} className="flex flex-col gap-3">
                    <BookCover
                      layout={concept.layout}
                      colour={
                        coverColours.find(
                          ({ name }) => name === concept.colour
                        ) ?? coverColours[0]
                      }
                      title={concept.title}
                      subtitle={concept.subtitle}
                      photo={concept.photo}
                      sizes="(min-width: 1024px) 220px, 30vw"
                      className={
                        index === chosen
                          ? "outline-2 outline-offset-4 outline-[#80d5cb]"
                          : undefined
                      }
                    />
                    <p className="flex flex-wrap items-center gap-x-1.5 pt-1 text-[13px] leading-5 text-[#d5ebe8]">
                      Concept {index + 1}
                      {index === chosen && (
                        <span className="flex items-center gap-1 font-semibold text-[#80d5cb]">
                          <MaterialIcon name="check" className="h-4 w-4" />
                          Chosen
                        </span>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/15 p-6 md:px-8 lg:flex-row lg:items-center lg:justify-between">
            <h3 className={stepLabel}>3. Your edits and approval</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {approvals.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-[#d5ebe8]"
                >
                  <MaterialIcon
                    name="check"
                    className="h-4 w-4 shrink-0 text-[#80d5cb]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Stagger className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {ai.uses.map((use) => (
            <StaggerItem
              key={use.title}
              className="flex flex-col gap-2 border-t-2 border-[#80d5cb] pt-4"
            >
              <h3 className="text-lg font-semibold leading-7">{use.title}</h3>
              <p className="text-pretty text-[15px] leading-6 text-[#d5ebe8]">
                {use.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="text-[13px] leading-5 text-[#a9c9c4]">{ai.note}</p>
      </Container>
    </section>
  );
}
