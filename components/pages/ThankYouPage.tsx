import { ButtonLink, Container, Section } from "@/components/ui/primitives";

/**
 * Shared by /thank-you and /bedankt — production renders one component at both.
 * These are conversion-tracking surfaces: kept at 200 so existing GTM triggers
 * keep firing, but noindex and disallowed in robots.txt.
 */
export function ThankYouPage() {
  return (
    <Section size="lg">
      <Container width="narrow">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Bedankt voor uw bericht</h1>
          <p className="mt-4 text-lg text-ink-muted">
            We hebben uw aanvraag goed ontvangen en nemen zo snel mogelijk contact met u op.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/" size="lg">Terug naar de startpagina</ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary" size="lg">Bekijk ons werk</ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
