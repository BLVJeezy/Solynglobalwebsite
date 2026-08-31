import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ButtonLink,
  Card,
  Container,
  Faq,
  Grid,
  Pill,
  Prose,
  Section,
  SectionHeading,
} from "@/components/ui/primitives";
import { getServicePage } from "@/lib/data/service-pages";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  type Crumb,
} from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

/**
 * The template behind the legacy B2B commercial routes. One record per route,
 * one intent per record (§7 invariant 3).
 */

export function servicePageMetadata(key: string): Metadata {
  const c = getServicePage(key);
  if (!c) return {};
  return buildMetadata({
    title: c.metaTitle,
    description: c.metaDescription,
    path: c.path,
  });
}

export function ServicePage({ pageKey }: { pageKey: string }) {
  const c = getServicePage(pageKey);
  if (!c) return null;

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    ...(c.parent ? [c.parent] : []),
    { name: c.eyebrow, path: c.path },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: c.h1,
            description: c.metaDescription,
            path: c.path,
            areaName: "Limburg",
            areaType: "AdministrativeArea",
          }),
          ...(c.faq.length > 0 ? [faqSchema(c.faq)!] : []),
        ]}
      />

      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container>
          <Pill tone="accent">{c.eyebrow}</Pill>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            {c.h1}
          </h1>
          <div className="mt-6 max-w-prose">
            <Prose>
              <p>{c.intro}</p>
            </Prose>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={c.primaryCta.href} size="lg">
              {c.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={c.secondaryCta.href} variant="secondary" size="lg">
              {c.secondaryCta.label}
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {c.sections.map((section, i) => (
        <Section
          key={section.heading}
          tone={i % 2 === 0 ? "surface" : "canvas"}
          aria-labelledby={`section-${i}`}
        >
          <Container>
            <SectionHeading id={`section-${i}`} title={section.heading} level={2} />
            {section.body.length > 0 ? (
              <div className="mt-6 max-w-prose">
                <Prose>
                  {section.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </Prose>
              </div>
            ) : null}
            {section.list ? (
              <Grid cols={section.list.length > 4 ? 3 : 2} as="ul" className="mt-10">
                {section.list.map((item) => (
                  <Card as="li" key={item.title}>
                    <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-ink-muted">{item.body}</p>
                  </Card>
                ))}
              </Grid>
            ) : null}
          </Container>
        </Section>
      ))}

      {c.faq.length > 0 ? (
        <Section tone="raised" aria-labelledby="faq-heading">
          <Container width="prose">
            <SectionHeading id="faq-heading" title="Veelgestelde vragen" />
            <div className="mt-8">
              <Faq items={c.faq} />
            </div>
          </Container>
        </Section>
      ) : null}

      <Section tone="ink" aria-labelledby="closing-heading">
        <Container>
          <div className="max-w-2xl">
            <h2 id="closing-heading" className="text-3xl font-semibold text-white md:text-4xl">
              {c.closing.heading}
            </h2>
            <p className="mt-4 text-lg text-white/70">{c.closing.body}</p>
            <div className="mt-8">
              <ButtonLink href={c.primaryCta.href} variant="inverse" size="lg">
                {c.primaryCta.label}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
