import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function NotFoundPage() {
  return (
    <Container narrow className="py-20 text-center">
      <p className="text-[13px] font-extrabold tracking-widest text-gold-text uppercase">Error 404</p>
      <h1 className="mt-3 font-serif text-[clamp(2.5rem,6vw,4rem)] leading-tight text-green">
        This page got tidied away
      </h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to something useful.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/articles" variant="outline">Browse articles</ButtonLink>
      </div>
    </Container>
  );
}
