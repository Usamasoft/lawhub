import { Container } from "@/components/layout/Container";

export default function Loading() {
  return (
    <Container className="min-h-[50vh] animate-pulse py-12 md:py-16">
      <div className="h-10 max-w-md rounded-xl bg-border" />
      <div className="mt-4 h-5 max-w-xl rounded-lg bg-border/80" />
      <div className="mt-3 h-5 max-w-lg rounded-lg bg-border/60" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-40 rounded-2xl bg-border/70" />
        ))}
      </div>
      <div className="mt-12 h-64 rounded-3xl bg-border/50" />
    </Container>
  );
}
