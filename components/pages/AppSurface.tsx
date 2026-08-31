import { ButtonLink, Card, Container, Section } from "@/components/ui/primitives";

/**
 * Placeholder shell for the private application routes that exist in
 * production (/login, /reset-password, /admin, /admin/analytics, /unsubscribe).
 *
 * These paths are KEPT so no existing link, bookmark or email footer 404s. The
 * authenticated application behind them is out of scope for this migration and
 * is NOT reimplemented here — pretending otherwise would be worse than an
 * honest placeholder. All are noindex and disallowed in robots.txt.
 */
export function AppSurface({ title, body }: { title: string; body: string }) {
  return (
    <Section size="lg">
      <Container width="narrow">
        <Card className="p-8">
          <h1 className="text-2xl font-semibold text-ink">{title}</h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">{body}</p>
          <div className="mt-8">
            <ButtonLink href="/" variant="secondary">Terug naar de startpagina</ButtonLink>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
