import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center pt-16">
      <Container className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">
          404
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
          Looks like this page took a wrong turn.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-text-secondary">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Button href="/" className="mt-8">
          Back to Home
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </Container>
    </section>
  );
}
