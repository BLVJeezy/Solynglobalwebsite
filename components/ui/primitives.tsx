import Link from "next/link";
import type { ReactNode } from "react";

/**
 * §48 — the shared component system. Every page composes these. No page
 * defines its own spacing, radius or button styling.
 */

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

// ── Layout ────────────────────────────────────────────────────────────────

export function Container({
  children,
  className,
  width = "default",
}: {
  children: ReactNode;
  className?: string;
  width?: "default" | "prose" | "narrow";
}) {
  const w =
    width === "prose" ? "max-w-prose" : width === "narrow" ? "max-w-narrow" : "max-w-container";
  return <div className={cx("mx-auto w-full px-5 md:px-8", w, className)}>{children}</div>;
}

export function Section({
  children,
  className,
  tone = "canvas",
  size = "default",
  id,
  as: Tag = "section",
  "aria-labelledby": labelledBy,
}: {
  children: ReactNode;
  className?: string;
  tone?: "canvas" | "surface" | "raised" | "ink";
  size?: "default" | "lg" | "sm";
  id?: string;
  as?: "section" | "div" | "aside";
  "aria-labelledby"?: string;
}) {
  const tones = {
    canvas: "bg-canvas text-ink",
    surface: "bg-surface text-ink",
    raised: "bg-raised text-ink",
    ink: "bg-ink text-white",
  } as const;
  const sizes = {
    sm: "py-12 md:py-16",
    default: "py-16 md:py-section",
    lg: "py-20 md:py-section-lg",
  } as const;
  return (
    <Tag id={id} aria-labelledby={labelledBy} className={cx(tones[tone], sizes[size], className)}>
      {children}
    </Tag>
  );
}

/** Section heading block with a consistent eyebrow + title + lede rhythm. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  id,
  align = "left",
  level = 2,
  tone = "ink",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
  align?: "left" | "center";
  level?: 2 | 3;
  tone?: "ink" | "inverse";
}) {
  const Heading = level === 2 ? "h2" : "h3";
  const alignment = align === "center" ? "text-center mx-auto" : "";
  return (
    <div className={cx("max-w-2xl", alignment)}>
      {eyebrow ? (
        <p
          className={cx(
            "mb-3 text-sm font-semibold uppercase tracking-[0.14em]",
            tone === "inverse" ? "text-white/60" : "text-accent",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={id}
        className={cx(
          "text-balance font-semibold",
          level === 2 ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl",
          tone === "inverse" ? "text-white" : "text-ink",
        )}
      >
        {title}
      </Heading>
      {lede ? (
        <p
          className={cx(
            "mt-4 text-lg",
            tone === "inverse" ? "text-white/70" : "text-ink-muted",
          )}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}

// ── Actions ───────────────────────────────────────────────────────────────

type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";
type ButtonSize = "md" | "lg";

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-canvas disabled:opacity-50 disabled:pointer-events-none";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "bg-surface text-ink border border-line-strong hover:bg-raised",
  ghost: "text-ink hover:bg-raised",
  inverse: "bg-white text-ink hover:bg-white/90",
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  // min-h-11 keeps every control at a touch-friendly 44px (§47)
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return cx(BUTTON_BASE, BUTTON_VARIANTS[variant], BUTTON_SIZES[size]);
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  prefetch,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  prefetch?: boolean;
}) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  if (isExternal) {
    return (
      <a href={href} className={cx(buttonClass(variant, size), className)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} prefetch={prefetch} className={cx(buttonClass(variant, size), className)}>
      {children}
    </Link>
  );
}

// ── Surfaces ──────────────────────────────────────────────────────────────

export function Card({
  children,
  className,
  as: Tag = "div",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
  interactive?: boolean;
}) {
  return (
    <Tag
      className={cx(
        "rounded-lg border border-line bg-surface p-6 shadow-card",
        interactive && "transition-colors hover:border-line-strong",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Grid({
  children,
  cols = 3,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  cols?: 2 | 3 | 4;
  className?: string;
  as?: "div" | "ul";
}) {
  const map = {
    2: "sm:grid-cols-1 md:grid-cols-2",
    3: "sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  } as const;
  return <Tag className={cx("grid grid-cols-1 gap-5", map[cols], className)}>{children}</Tag>;
}

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "text-lg leading-relaxed text-ink-muted",
        "[&>p]:mt-5 [&>p:first-child]:mt-0",
        "[&_strong]:font-semibold [&_strong]:text-ink",
        "[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-accent-hover",
        "[&>h2]:mt-12 [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:text-ink",
        "[&>h3]:mt-8 [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-ink",
        "[&>ul]:mt-5 [&>ul]:space-y-2 [&>ul]:pl-5 [&>ul]:list-disc",
        "[&>ol]:mt-5 [&>ol]:space-y-2 [&>ol]:pl-5 [&>ol]:list-decimal",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Pill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        tone === "accent"
          ? "bg-accent-soft text-accent-ink"
          : "border border-line bg-surface text-ink-muted",
      )}
    >
      {children}
    </span>
  );
}

/**
 * §6 invariant / §51 — FAQ content is rendered as plain, always-visible HTML.
 * <details> keeps it collapsible without hiding it from crawlers or requiring
 * JavaScript, so the content exists regardless of interaction.
 */
export function Faq({ items }: { items: Array<{ q: string; a: string }> }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold text-ink marker:content-none">
            <span>{item.q}</span>
            <span
              aria-hidden="true"
              className="mt-1 shrink-0 text-ink-subtle transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-ink-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
