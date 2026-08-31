"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { buttonClass, Card, cx } from "@/components/ui/primitives";
import { activeLocations } from "@/lib/data/locations";
import { questionsForService, type QuestionDefinition } from "@/lib/data/questions";
import { activeServices, getService, searchServices } from "@/lib/data/services";
import {
  progress,
  stepsFor,
  urgencyOptionsFor,
  type LeadFormStep,
} from "@/lib/lead/machine";
import { URGENCY_LABELS, type LeadUrgency } from "@/lib/lead/schema";

/**
 * §20 / §21 — the multistep request flow.
 *
 * One screen per decision, questions rendered from configuration, and no
 * per-service branching anywhere in this component.
 */

type Answers = Record<string, unknown>;

interface FormState {
  serviceSlug: string;
  answers: Answers;
  postcode: string;
  municipality: string;
  urgency: LeadUrgency | "";
  description: string;
  firstName: string;
  email: string;
  phone: string;
  privacyAccepted: boolean;
  marketingAccepted: boolean;
}

const EMPTY: FormState = {
  serviceSlug: "",
  answers: {},
  postcode: "",
  municipality: "",
  urgency: "",
  description: "",
  firstName: "",
  email: "",
  phone: "",
  privacyAccepted: false,
  marketingAccepted: false,
};

export function RequestFlow({ initialServiceSlug = "" }: { initialServiceSlug?: string }) {
  const [state, setState] = useState<FormState>({
    ...EMPTY,
    serviceSlug: initialServiceSlug,
  });
  const [step, setStep] = useState<LeadFormStep>(initialServiceSlug ? "DETAILS" : "SERVICE");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const service = getService(state.serviceSlug);
  const questions = useMemo(
    () => (service ? questionsForService(service.id) : []),
    [service],
  );
  const steps = useMemo(() => stepsFor(questions.length > 0), [questions.length]);
  const { index, total } = progress(step, steps);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((s) => ({ ...s, [key]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  }

  function setAnswer(id: string, value: unknown) {
    setState((s) => ({ ...s, answers: { ...s.answers, [id]: value } }));
    setErrors((e) => {
      const next = { ...e };
      delete next[`answers.${id}`];
      return next;
    });
  }

  function validateStep(): boolean {
    const next: Record<string, string> = {};

    if (step === "SERVICE" && !service) {
      next.serviceSlug = "Kies een dienst om verder te gaan.";
    }

    if (step === "DETAILS") {
      for (const q of questions) {
        if (!q.required) continue;
        const v = state.answers[q.id];
        const empty =
          v === undefined ||
          v === "" ||
          v === null ||
          (Array.isArray(v) && v.length === 0);
        if (empty) next[`answers.${q.id}`] = "Dit veld is verplicht.";
      }
    }

    if (step === "LOCATION") {
      if (!/^[1-9][0-9]{3}$/.test(state.postcode.trim())) {
        next.postcode = "Geef een geldige Belgische postcode (4 cijfers).";
      }
      if (state.municipality.trim().length < 2) {
        next.municipality = "Vul je gemeente in.";
      }
    }

    if (step === "URGENCY" && !state.urgency) {
      next.urgency = "Kies wanneer je geholpen wil worden.";
    }

    if (step === "CONTACT") {
      if (state.firstName.trim().length < 1) next.firstName = "Vul je voornaam in.";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(state.email.trim())) {
        next.email = "Geef een geldig e-mailadres.";
      }
      if (!/^[+0-9][0-9\s().\-/]{6,}$/.test(state.phone.trim())) {
        next.phone = "Geef een geldig telefoonnummer.";
      }
    }

    if (step === "CONSENT" && !state.privacyAccepted) {
      next.privacyAccepted = "Je moet akkoord gaan met het privacybeleid.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function goNext() {
    if (!validateStep()) return;
    const i = steps.indexOf(step);
    const target = steps[i + 1];
    if (target) setStep(target);
  }

  function goBack() {
    const i = steps.indexOf(step);
    const target = steps[i - 1];
    if (target) setStep(target);
  }

  async function submit() {
    if (!validateStep() || !service) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service.slug,
          categoryId: service.categoryId,
          answers: state.answers,
          description: state.description || undefined,
          location: {
            postcode: state.postcode.trim(),
            municipality: state.municipality.trim(),
          },
          urgency: state.urgency,
          customer: {
            firstName: state.firstName.trim(),
            email: state.email.trim(),
            phone: state.phone.trim(),
          },
          consent: {
            privacyAccepted: true,
            marketingAccepted: state.marketingAccepted,
          },
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      setStep("SUCCESS");
    } catch {
      setSubmitError(
        "Er ging iets mis bij het verzenden. Probeer opnieuw, of neem rechtstreeks contact op.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "SUCCESS") {
    return (
      <Card className="p-8 text-center">
        <h2 className="text-2xl font-semibold text-ink">Je aanvraag is verzonden</h2>
        <p className="mx-auto mt-3 max-w-md text-base text-ink-muted">
          We bekijken je aanvraag en brengen je in contact met geschikte bedrijven in jouw regio.
          Je krijgt een bevestiging op het opgegeven e-mailadres.
        </p>
        <div className="mt-8">
          <Link href="/" className={buttonClass("secondary")}>
            Terug naar de startpagina
          </Link>
        </div>
      </Card>
    );
  }

  const isLast = step === "CONSENT";

  return (
    <Card className="p-6 md:p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-ink">
            Stap {index} van {total}
          </span>
          <span className="text-ink-subtle">{service?.displayName ?? "Kies een dienst"}</span>
        </div>
        <div
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-raised"
          role="progressbar"
          aria-valuenow={index}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-label="Voortgang van je aanvraag"
        >
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${(index / total) * 100}%` }}
          />
        </div>
      </div>

      {step === "SERVICE" ? (
        <ServiceStep
          value={state.serviceSlug}
          onChange={(slug) => update("serviceSlug", slug)}
          error={errors.serviceSlug}
        />
      ) : null}

      {step === "DETAILS" ? (
        <Fieldset legend="Vertel wat meer over je aanvraag">
          <div className="space-y-6">
            {questions.map((q) => (
              <QuestionField
                key={q.id}
                question={q}
                value={state.answers[q.id]}
                onChange={(v) => setAnswer(q.id, v)}
                error={errors[`answers.${q.id}`]}
              />
            ))}
          </div>
        </Fieldset>
      ) : null}

      {step === "LOCATION" ? (
        <Fieldset legend="Waar moet het werk gebeuren?">
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              id="postcode"
              label="Postcode"
              value={state.postcode}
              onChange={(v) => update("postcode", v)}
              error={errors.postcode}
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="3700"
            />
            <div>
              <label htmlFor="municipality" className="block text-sm font-medium text-ink">
                Gemeente
              </label>
              <input
                id="municipality"
                list="municipality-options"
                value={state.municipality}
                onChange={(e) => update("municipality", e.target.value)}
                autoComplete="address-level2"
                placeholder="Tongeren"
                aria-invalid={Boolean(errors.municipality)}
                className={inputClass(Boolean(errors.municipality))}
              />
              <datalist id="municipality-options">
                {activeLocations().map((l) => (
                  <option key={l.id} value={l.municipality} />
                ))}
              </datalist>
              {errors.municipality ? <FieldError>{errors.municipality}</FieldError> : null}
            </div>
          </div>
        </Fieldset>
      ) : null}

      {step === "URGENCY" ? (
        <Fieldset legend="Wanneer wil je geholpen worden?">
          <div className="space-y-3">
            {urgencyOptionsFor(service).map((o) => (
              <OptionRow
                key={o.value}
                name="urgency"
                type="radio"
                checked={state.urgency === o.value}
                onChange={() => update("urgency", o.value)}
                label={URGENCY_LABELS[o.value]}
              />
            ))}
          </div>
          {errors.urgency ? <FieldError>{errors.urgency}</FieldError> : null}
        </Fieldset>
      ) : null}

      {step === "PROJECT" ? (
        <Fieldset legend="Omschrijf je aanvraag">
          <label htmlFor="description" className="block text-sm font-medium text-ink">
            Wat moet er precies gebeuren? <span className="text-ink-subtle">(optioneel)</span>
          </label>
          <textarea
            id="description"
            rows={6}
            value={state.description}
            onChange={(e) => update("description", e.target.value)}
            maxLength={2000}
            placeholder="Hoe meer context je geeft, hoe gerichter de reacties zijn."
            className={cx(inputClass(false), "resize-y")}
          />
          <p className="mt-2 text-sm text-ink-subtle">
            {state.description.length}/2000 tekens
          </p>
        </Fieldset>
      ) : null}

      {step === "CONTACT" ? (
        <Fieldset legend="Hoe kunnen bedrijven je bereiken?">
          <div className="space-y-5">
            <TextField
              id="firstName"
              label="Voornaam"
              value={state.firstName}
              onChange={(v) => update("firstName", v)}
              error={errors.firstName}
              autoComplete="given-name"
            />
            <TextField
              id="email"
              label="E-mailadres"
              type="email"
              value={state.email}
              onChange={(v) => update("email", v)}
              error={errors.email}
              autoComplete="email"
              inputMode="email"
            />
            <TextField
              id="phone"
              label="Telefoonnummer"
              type="tel"
              value={state.phone}
              onChange={(v) => update("phone", v)}
              error={errors.phone}
              autoComplete="tel"
              inputMode="tel"
            />
          </div>
          {/* §50 — say plainly what happens with the data, before it is given. */}
          <p className="mt-5 rounded-md bg-accent-soft p-4 text-sm text-accent-ink">
            Je aanvraag wordt alleen gedeeld met bedrijven die relevant zijn voor jouw vraag.
          </p>
        </Fieldset>
      ) : null}

      {step === "CONSENT" ? (
        <Fieldset legend="Bevestigen en verzenden">
          <div className="space-y-4">
            {/* §50 — not pre-checked, and required separately from marketing. */}
            <OptionRow
              name="privacy"
              type="checkbox"
              checked={state.privacyAccepted}
              onChange={() => update("privacyAccepted", !state.privacyAccepted)}
              label={
                <>
                  Ik ga akkoord met het{" "}
                  <Link href="/privacy" className="text-accent underline underline-offset-2">
                    privacybeleid
                  </Link>{" "}
                  en met het delen van mijn aanvraag met relevante bedrijven.
                </>
              }
            />
            {errors.privacyAccepted ? <FieldError>{errors.privacyAccepted}</FieldError> : null}

            <OptionRow
              name="marketing"
              type="checkbox"
              checked={state.marketingAccepted}
              onChange={() => update("marketingAccepted", !state.marketingAccepted)}
              label="Houd me op de hoogte van nieuws van Solyn. (optioneel)"
            />
          </div>

          {submitError ? (
            <p role="alert" className="mt-5 rounded-md bg-red-50 p-4 text-sm text-red-800">
              {submitError}
            </p>
          ) : null}
        </Fieldset>
      ) : null}

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={goBack}
          disabled={steps.indexOf(step) === 0}
          className={buttonClass("ghost", "lg")}
        >
          Vorige
        </button>
        {isLast ? (
          <button
            type="button"
            onClick={submit}
            disabled={submitting}
            className={buttonClass("primary", "lg")}
          >
            {submitting ? "Bezig met verzenden…" : "Aanvraag verzenden"}
          </button>
        ) : (
          <button type="button" onClick={goNext} className={buttonClass("primary", "lg")}>
            Volgende
          </button>
        )}
      </div>
    </Card>
  );
}

// ── Step: service picker with synonym search (§19) ────────────────────────

function ServiceStep({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (slug: string) => void;
  error?: string;
}) {
  const [query, setQuery] = useState("");
  const results = query.trim().length >= 2 ? searchServices(query, 8) : activeServices();

  return (
    <Fieldset legend="Waar ben je naar op zoek?">
      <label htmlFor="service-search" className="block text-sm font-medium text-ink">
        Zoek een dienst
      </label>
      <input
        id="service-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Bijvoorbeeld: lood…"
        autoComplete="off"
        className={inputClass(false)}
      />

      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {results.map((s) => (
          <li key={s.slug}>
            <button
              type="button"
              onClick={() => onChange(s.slug)}
              aria-pressed={value === s.slug}
              className={cx(
                "flex min-h-12 w-full items-center rounded-md border px-4 text-left text-sm font-medium transition-colors",
                value === s.slug
                  ? "border-accent bg-accent-soft text-accent-ink"
                  : "border-line bg-surface text-ink hover:border-line-strong",
              )}
            >
              {s.displayName}
            </button>
          </li>
        ))}
      </ul>

      {results.length === 0 ? (
        <p className="mt-4 text-sm text-ink-muted">
          Geen dienst gevonden voor &ldquo;{query}&rdquo;. Probeer een ander woord.
        </p>
      ) : null}

      {error ? <FieldError>{error}</FieldError> : null}
    </Fieldset>
  );
}

// ── Config-driven question renderer (§21) ─────────────────────────────────

function QuestionField({
  question,
  value,
  onChange,
  error,
}: {
  question: QuestionDefinition;
  value: unknown;
  onChange: (v: unknown) => void;
  error?: string;
}) {
  const invalid = Boolean(error);

  if (question.type === "single-select" && question.options) {
    return (
      <fieldset>
        <legend className="text-sm font-medium text-ink">
          {question.label}
          {!question.required ? <span className="text-ink-subtle"> (optioneel)</span> : null}
        </legend>
        {question.hint ? <p className="mt-1 text-sm text-ink-subtle">{question.hint}</p> : null}
        <div className="mt-3 space-y-2">
          {question.options.map((o) => (
            <OptionRow
              key={o.value}
              name={question.id}
              type="radio"
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              label={o.label}
            />
          ))}
        </div>
        {error ? <FieldError>{error}</FieldError> : null}
      </fieldset>
    );
  }

  if (question.type === "multi-select" && question.options) {
    const selected = Array.isArray(value) ? (value as string[]) : [];
    return (
      <fieldset>
        <legend className="text-sm font-medium text-ink">
          {question.label}
          {!question.required ? <span className="text-ink-subtle"> (optioneel)</span> : null}
        </legend>
        {question.hint ? <p className="mt-1 text-sm text-ink-subtle">{question.hint}</p> : null}
        <div className="mt-3 space-y-2">
          {question.options.map((o) => (
            <OptionRow
              key={o.value}
              name={`${question.id}-${o.value}`}
              type="checkbox"
              checked={selected.includes(o.value)}
              onChange={() =>
                onChange(
                  selected.includes(o.value)
                    ? selected.filter((v) => v !== o.value)
                    : [...selected, o.value],
                )
              }
              label={o.label}
            />
          ))}
        </div>
        {error ? <FieldError>{error}</FieldError> : null}
      </fieldset>
    );
  }

  if (question.type === "boolean") {
    return (
      <fieldset>
        <legend className="text-sm font-medium text-ink">{question.label}</legend>
        {question.hint ? <p className="mt-1 text-sm text-ink-subtle">{question.hint}</p> : null}
        <div className="mt-3 space-y-2">
          <OptionRow
            name={question.id}
            type="radio"
            checked={value === true}
            onChange={() => onChange(true)}
            label="Ja"
          />
          <OptionRow
            name={question.id}
            type="radio"
            checked={value === false}
            onChange={() => onChange(false)}
            label="Nee"
          />
        </div>
        {error ? <FieldError>{error}</FieldError> : null}
      </fieldset>
    );
  }

  if (question.type === "textarea") {
    return (
      <div>
        <label htmlFor={question.id} className="block text-sm font-medium text-ink">
          {question.label}
        </label>
        {question.hint ? <p className="mt-1 text-sm text-ink-subtle">{question.hint}</p> : null}
        <textarea
          id={question.id}
          rows={4}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid}
          className={cx(inputClass(invalid), "resize-y")}
        />
        {error ? <FieldError>{error}</FieldError> : null}
      </div>
    );
  }

  // text and number
  return (
    <div>
      <label htmlFor={question.id} className="block text-sm font-medium text-ink">
        {question.label}
        {!question.required ? <span className="text-ink-subtle"> (optioneel)</span> : null}
      </label>
      {question.hint ? <p className="mt-1 text-sm text-ink-subtle">{question.hint}</p> : null}
      <input
        id={question.id}
        type={question.type === "number" ? "number" : "text"}
        inputMode={question.type === "number" ? "numeric" : undefined}
        value={typeof value === "string" || typeof value === "number" ? String(value) : ""}
        onChange={(e) =>
          onChange(question.type === "number" ? e.target.valueAsNumber || "" : e.target.value)
        }
        placeholder={question.placeholder}
        aria-invalid={invalid}
        className={inputClass(invalid)}
      />
      {error ? <FieldError>{error}</FieldError> : null}
    </div>
  );
}

// ── Small shared form pieces ──────────────────────────────────────────────

function inputClass(invalid: boolean) {
  return cx(
    "mt-2 block min-h-12 w-full rounded-md border bg-surface px-4 py-3 text-base text-ink",
    "placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-0",
    invalid ? "border-red-400" : "border-line-strong",
  );
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="text-xl font-semibold text-ink">{legend}</legend>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="mt-2 text-sm text-red-700">
      {children}
    </p>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "email" | "tel";
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={inputClass(Boolean(error))}
      />
      {error ? <FieldError>{error}</FieldError> : null}
    </div>
  );
}

function OptionRow({
  name,
  type,
  checked,
  onChange,
  label,
}: {
  name: string;
  type: "radio" | "checkbox";
  checked: boolean;
  onChange: () => void;
  label: React.ReactNode;
}) {
  return (
    <label
      className={cx(
        "flex min-h-12 cursor-pointer items-start gap-3 rounded-md border p-3 transition-colors",
        checked ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-line-strong",
      )}
    >
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        className="mt-1 h-4 w-4 shrink-0 accent-accent"
      />
      <span className="text-sm leading-relaxed text-ink">{label}</span>
    </label>
  );
}
