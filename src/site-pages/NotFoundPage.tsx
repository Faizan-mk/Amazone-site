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
      <form action="/articles" method="get" role="search" className="mx-auto mt-8 flex max-w-md items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white py-1.5 pr-1.5 pl-5">
        <label htmlFor="notfound-search" className="sr-only">Search finds</label>
        <input id="notfound-search" name="q" type="search" placeholder="Search finds…" className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base text-ink outline-none" />
        <button type="submit" className="min-h-12 cursor-pointer rounded-full bg-green px-6 font-extrabold text-white hover:bg-green-2">Search</button>
      </form>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/articles" variant="outline">Browse articles</ButtonLink>
      </div>
    </Container>
  );
}
