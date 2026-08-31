import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink, Container, Prose, Section } from "@/components/ui/primitives";
import { getArticle, KNOWLEDGE_ARTICLES } from "@/lib/data/knowledge";
import { articleSchema, breadcrumbSchema, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return KNOWLEDGE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/kennisbank/${article.slug}`,
    ogType: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Kennisbank", path: "/kennisbank" },
    { name: article.title, path: `/kennisbank/${article.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          articleSchema({
            headline: article.title,
            description: article.metaDescription,
            path: `/kennisbank/${article.slug}`,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
          }),
        ]}
      />

      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container width="prose">
          <article>
            <h1 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              {article.h1}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-ink-muted">{article.intro}</p>

            <div className="mt-12">
              <Prose>
                {article.sections.map((s) => (
                  <section key={s.heading}>
                    <h2>{s.heading}</h2>
                    {s.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {s.list ? (
                      <ul>
                        {s.list.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </Prose>
            </div>
          </article>

          <aside className="mt-14 rounded-lg border border-line bg-surface p-6">
            <h2 className="text-lg font-semibold text-ink">Hulp nodig hierbij?</h2>
            <p className="mt-2 text-base text-ink-muted">
              We bekijken graag hoe dit voor jouw bedrijf zit.
            </p>
            <div className="mt-5">
              <ButtonLink href={article.relatedPath}>{article.relatedLabel}</ButtonLink>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
