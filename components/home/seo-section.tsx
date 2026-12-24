import {
  ChartLine,
  ClipboardCheck,
  FileText,
  Gauge,
  KeyRound,
  Link2,
  MapPin,
  Search,
  SearchCheck,
  Star,
} from "lucide-react";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

const benefits = [
  "Show up when people search for what you sell",
  "Bring in visitors without paying for every click",
  "See your progress in a clear monthly report",
];

const services = [
  {
    icon: ClipboardCheck,
    title: "SEO audit",
    description:
      "We check your whole website and show you what is holding it back on Google.",
  },
  {
    icon: SearchCheck,
    title: "Google indexing",
    description:
      "We submit your pages through Search Console and fix what stops them appearing.",
  },
  {
    icon: KeyRound,
    title: "Keyword research",
    description:
      "We find what your customers type into Google and which searches are worth targeting.",
  },
  {
    icon: FileText,
    title: "On-page SEO & content",
    description:
      "Clear titles, descriptions, and helpful pages that answer what people search for.",
  },
  {
    icon: Gauge,
    title: "Technical SEO",
    description:
      "A fast, secure, mobile-friendly website that Google can read without errors.",
  },
  {
    icon: MapPin,
    title: "Local SEO",
    description:
      "Get found on Google Maps and in “near me” searches with a well-built Business Profile.",
  },
  {
    icon: Link2,
    title: "Link building",
    description:
      "Quality listings and links from trusted websites, so Google trusts yours too.",
  },
  {
    icon: ChartLine,
    title: "Tracking & reports",
    description:
      "See your rankings, visitors, and enquiries in a simple report every month.",
  },
];

/** A made-up search page where the customer's business climbs to first place. */
function RankingPreview() {
  return (
    <figure className="flex flex-col gap-3">
      <div
        aria-hidden="true"
        className="rounded-2xl bg-white p-4 text-[#191c1e] shadow-2xl shadow-black/30 sm:p-6"
      >
        <div className="flex items-center gap-3 rounded-full border border-[#bdc9c6] px-4 py-3">
          <Search className="size-4 shrink-0 text-[#005c55]" />
          <span className="truncate text-sm">best service in my city</span>
        </div>

        <div className="mt-4 grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3">
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((rank) => (
              <span
                key={rank}
                className="flex h-21 items-center justify-center font-mono text-sm font-bold text-[#5f6a68]"
              >
                {rank}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <div className="seo-rank-you relative z-10 flex h-21 items-center justify-between gap-3 rounded-lg border-2 border-[#005c55] bg-[#eaf5f3] px-4 shadow-lg shadow-[#005c55]/15">
              <div className="min-w-0">
                <p className="truncate font-heading text-base font-semibold text-[#005c55]">
                  Your Business
                </p>
                <p className="truncate text-xs text-[#3e4947]">
                  www.yourbusiness.in
                </p>
                <p className="mt-1 flex gap-0.5 text-[#f59e0b]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="size-3 fill-current" />
                  ))}
                </p>
              </div>
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#005c55] px-2.5 py-1 text-xs font-semibold text-white">
                <MaterialIcon
                  name="arrow_forward"
                  className="size-3.5 -rotate-90"
                />
                Top
              </span>
            </div>
            {[1, 2].map((other) => (
              <div
                key={other}
                className="seo-rank-other flex h-21 flex-col justify-center gap-2 rounded-lg border border-[#dfe5e4] px-4"
              >
                <span className="h-2.5 w-2/5 rounded-full bg-[#cfd8d6]" />
                <span className="h-2 w-4/5 rounded-full bg-[#e6ebea]" />
                <span className="h-2 w-3/5 rounded-full bg-[#e6ebea]" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="text-center text-xs text-[#b9dcd7]">
        Example of what SEO aims for. Real rankings vary by market.
      </figcaption>
    </figure>
  );
}

export function SeoSection() {
  return (
    <section
      id="seo"
      className="border-b border-border bg-bg-secondary py-16 md:py-24"
    >
      <Container className="flex flex-col gap-6">
        <Reveal className="mb-2 flex max-w-prose flex-col gap-2">
          <h2 className="text-balance text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-text-primary md:text-[40px] md:leading-[46px] md:tracking-[-1px]">
            SEO services that get you found on Google.
          </h2>
          <p className="text-pretty text-[15px] leading-6 text-text-secondary">
            From the first audit to monthly reports, we handle everything your
            website needs to rank better and bring in more enquiries.
          </p>
        </Reveal>

        <Reveal className="grid grid-cols-1 items-center gap-10 rounded-3xl bg-linear-135 from-[#00786f] via-[#005c55] to-[#00332f] p-6 text-white sm:p-8 md:p-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-5">
            <h3 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
              Your customers are searching right now. Be the one they find.
            </h3>
            <p className="max-w-prose text-pretty text-base leading-7 text-[#d5ebe8]">
              We help your website rank higher for the searches that matter to
              your business, so more of the right people visit, call, and buy.
            </p>
            <ul className="flex flex-col gap-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <MaterialIcon
                    name="check_circle"
                    className="mt-0.5 size-5 shrink-0 text-[#fbb52c]"
                  />
                  <span className="text-[15px] leading-6">{benefit}</span>
                </li>
              ))}
            </ul>
            <Button
              href="/contact"
              size="lg"
              className="mt-2 bg-white text-[#005c55] hover:bg-[#d5ebe8] focus-visible:ring-white focus-visible:ring-offset-[#005c55]"
            >
              Get More Customers from Google
            </Button>
          </div>
          <RankingPreview />
        </Reveal>

        <Stagger className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description }) => (
            <StaggerItem
              key={title}
              className="flex flex-col gap-4 rounded-xl border border-border bg-bg-card p-6 shadow-xs hover:border-brand-primary hover:shadow-md"
            >
              <span className="flex size-11 items-center justify-center rounded-md bg-surface-variant text-brand-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold leading-6 text-text-primary">
                  {title}
                </h3>
                <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                  {description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal>
          <p className="text-pretty text-center text-[15px] leading-6 text-text-secondary">
            We practise what we offer: this website scored{" "}
            <strong className="font-semibold text-text-primary">
              100 out of 100 for SEO
            </strong>{" "}
            in Google&apos;s PageSpeed test, December 2026.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
