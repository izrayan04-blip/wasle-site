import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <section className="flex min-h-screen items-center justify-center">
      <Container className="flex flex-col items-center gap-4 text-center">
        <span className="h-9 w-9 animate-spin rounded-full border-2 border-neon-cyan/20 border-t-neon-cyan" aria-hidden="true" />
        <p className="font-display text-xs uppercase tracking-widest text-mist">Chargement du studio…</p>
      </Container>
    </section>
  );
}
