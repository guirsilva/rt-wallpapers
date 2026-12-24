"use client";

import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  LoaderCircle,
  Plus,
  Send,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DETAILS_MAX,
  firstName,
  hasErrors,
  initialValues,
  MAX_WALLS,
  type QuoteErrors,
  type QuoteValues,
  type StepIndex,
  sanitizeDecimal,
  sanitizePhone,
  sourceOptions,
  steps,
  surfaceOptions,
  TEXT_MAX,
  validateStep,
  yesNoOptions,
} from "@/lib/quote";
import { retailers, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  CheckboxField,
  ChoiceField,
  FieldError,
  TextAreaField,
  TextField,
} from "./fields";

type Status = "idle" | "sending" | "error" | "sent";

export function QuoteForm() {
  const [step, setStep] = useState<StepIndex>(0);
  const [values, setValues] = useState<QuoteValues>(initialValues);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [website, setWebsite] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // a cada troca de etapa: foco no título da etapa e topo do formulário à vista
  // biome-ignore lint/correctness/useExhaustiveDependencies: reage só à troca de etapa/estado final
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    const top = rootRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) rootRef.current?.scrollIntoView({ block: "start" });
  }, [step, status === "sent"]);

  const set = <K extends keyof QuoteValues>(key: K, value: QuoteValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!(key in current)) return current;
      const { [key]: _removed, ...rest } = current;
      return rest;
    });
  };

  const setWall = (index: number, side: "width" | "height", raw: string) => {
    const value = sanitizeDecimal(raw);
    setValues((current) => ({
      ...current,
      walls: current.walls.map((wall, i) =>
        i === index ? { ...wall, [side]: value } : wall,
      ),
    }));
    setErrors((current) => {
      const key = `walls.${index}.${side}`;
      if (!(key in current)) return current;
      const { [key]: _removed, ...rest } = current;
      return rest;
    });
  };

  const addWall = () =>
    setValues((current) =>
      current.walls.length >= MAX_WALLS
        ? current
        : { ...current, walls: [...current.walls, { width: "", height: "" }] },
    );

  const removeWall = (index: number) => {
    setValues((current) => ({
      ...current,
      walls: current.walls.filter((_, i) => i !== index),
    }));
    // os erros das paredes seguintes mudariam de posição: limpa os de paredes
    clearWallErrors();
  };

  const clearWallErrors = () =>
    setErrors((current) =>
      Object.fromEntries(
        Object.entries(current).filter(([key]) => !key.startsWith("walls.")),
      ),
    );

  const focusFirstError = (found: QuoteErrors) => {
    requestAnimationFrame(() => {
      const root = rootRef.current;
      if (!root) return;
      const fields = Array.from(
        root.querySelectorAll<HTMLElement>("[data-field]"),
      );
      const target = fields.find((el) => {
        const name = el.dataset.field;
        return name ? name in found : false;
      });
      const focusable = target?.matches("input, textarea")
        ? target
        : target?.querySelector<HTMLElement>("input, textarea");
      focusable?.focus();
    });
  };

  const validate = () => {
    const found = validateStep(step, values);
    setErrors(found);
    if (hasErrors(found)) {
      focusFirstError(found);
      return false;
    }
    return true;
  };

  const next = () => {
    if (!validate()) return;
    setStep((current) => Math.min(3, current + 1) as StepIndex);
  };

  const back = () => {
    setErrors({});
    setStep((current) => Math.max(0, current - 1) as StepIndex);
  };

  const submit = async () => {
    if (!validate()) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const sent = status === "sent";
  const progress = sent ? 100 : ((step + 1) / steps.length) * 100;
  const current = steps[step];

  return (
    <div
      ref={rootRef}
      className="scroll-mt-[calc(var(--nav-h)+1rem)] bg-white shadow-[0_30px_60px_-40px_rgb(17_17_17/0.6)]"
    >
      {/* Progresso */}
      <div className="border-b border-silver px-6 pt-6 pb-5 sm:px-10">
        <div className="flex items-center justify-between gap-4 text-xs text-slate">
          <p aria-live="polite">
            {sent ? (
              "All steps complete"
            ) : (
              <>
                Step {step + 1} of {steps.length}
                <span className="mx-1.5 text-steel">·</span>
                <span className="font-semibold text-carbon">
                  {current.label}
                </span>
              </>
            )}
          </p>
          <p className="tabular-nums">{Math.round(progress)}%</p>
        </div>
        <div
          role="progressbar"
          aria-label="Form progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          className="mt-3 grid h-1.5 grid-cols-4 gap-1"
        >
          {steps.map((item, index) => (
            <span key={item.id} className="relative overflow-hidden bg-silver">
              <span
                className="absolute inset-0 origin-left bg-carbon transition-transform duration-500 ease-out"
                style={{
                  transform: `scaleX(${sent || index <= step ? 1 : 0})`,
                }}
              />
            </span>
          ))}
        </div>
      </div>

      {sent ? (
        <div className="animate-in px-6 py-14 duration-500 fade-in-0 slide-in-from-bottom-2 sm:px-10 sm:py-16">
          <span className="flex size-12 items-center justify-center bg-carbon text-white">
            <Send className="size-5" aria-hidden="true" />
          </span>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-7 text-[2rem] outline-none sm:text-[2.4rem]"
          >
            Thanks, {firstName(values.fullName)}! Your request is on its way.
          </h2>
          <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-slate">
            We'll get in touch soon to talk about your project. Questions in the
            meantime? Call or text{" "}
            <a
              href={site.phoneHref}
              className="font-semibold whitespace-nowrap text-carbon underline underline-offset-4"
            >
              {site.phone}
            </a>
            .
          </p>
        </div>
      ) : (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (step < 3) next();
            else void submit();
          }}
          className="px-6 py-8 sm:px-10 sm:py-10"
        >
          {/* campo-isca contra robôs */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <label>
              Website
              <input
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </label>
          </div>

          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-[1.6rem] outline-none"
          >
            {current.label}
          </h2>

          <div
            key={step}
            className="mt-7 animate-in space-y-6 duration-300 fade-in-0 slide-in-from-right-2"
          >
            {step === 0 ? (
              <>
                <TextField
                  name="fullName"
                  label="Full name"
                  autoComplete="name"
                  maxLength={TEXT_MAX}
                  value={values.fullName}
                  error={errors.fullName}
                  onValueChange={(value) => set("fullName", value)}
                />
                <div className="grid gap-6 sm:grid-cols-2">
                  <TextField
                    name="phone"
                    label="Phone number"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(346) 555-0123"
                    maxLength={TEXT_MAX}
                    value={values.phone}
                    error={errors.phone}
                    onValueChange={(value) =>
                      set("phone", sanitizePhone(value))
                    }
                  />
                  <TextField
                    name="email"
                    label="E-mail"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    maxLength={TEXT_MAX}
                    value={values.email}
                    error={errors.email}
                    onValueChange={(value) => set("email", value)}
                  />
                </div>
              </>
            ) : null}

            {step === 1 ? (
              <>
                <TextField
                  name="street"
                  label="Street Address"
                  autoComplete="address-line1"
                  maxLength={TEXT_MAX}
                  value={values.street}
                  error={errors.street}
                  onValueChange={(value) => set("street", value)}
                />
                <TextField
                  name="unit"
                  label="Apartment, Suite, Unit, etc."
                  optional
                  autoComplete="address-line2"
                  maxLength={TEXT_MAX}
                  value={values.unit}
                  error={errors.unit}
                  onValueChange={(value) => set("unit", value)}
                />
                <div className="grid gap-6 sm:grid-cols-[1.4fr_1fr]">
                  <TextField
                    name="city"
                    label="City"
                    autoComplete="address-level2"
                    maxLength={TEXT_MAX}
                    value={values.city}
                    error={errors.city}
                    onValueChange={(value) => set("city", value)}
                  />
                  <TextField
                    name="zip"
                    label="ZIP Code"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    placeholder="77002"
                    maxLength={10}
                    value={values.zip}
                    error={errors.zip}
                    onValueChange={(value) =>
                      set("zip", value.replace(/[^0-9-]/g, ""))
                    }
                  />
                </div>
              </>
            ) : null}

            {step === 2 ? (
              <>
                <fieldset>
                  <legend className="mb-3 text-[0.92rem] font-semibold text-carbon">
                    Wall measurements{" "}
                    <span className="font-normal text-slate">
                      — Width (ft) × Height (ft)
                    </span>
                  </legend>
                  {/* com "I'm not sure" marcado, as medidas ficam desativadas */}
                  <fieldset
                    disabled={values.wallsUnsure}
                    aria-label="Walls"
                    className="transition-opacity disabled:opacity-40"
                  >
                    <ol className="space-y-3">
                      {values.walls.map((wall, index) => {
                        const widthKey = `walls.${index}.width`;
                        const heightKey = `walls.${index}.height`;
                        const wallError = errors[widthKey] ?? errors[heightKey];
                        return (
                          // biome-ignore lint/suspicious/noArrayIndexKey: as paredes não têm id; a ordem é a identidade
                          <li key={index}>
                            <div className="flex items-center gap-2 sm:gap-3">
                              <span className="w-14 shrink-0 text-xs font-semibold tracking-[0.12em] text-slate uppercase">
                                Wall {index + 1}
                              </span>
                              <div
                                data-field={widthKey}
                                className="relative flex-1"
                              >
                                <input
                                  aria-label={`Wall ${index + 1} width in feet`}
                                  inputMode="decimal"
                                  placeholder="Width"
                                  value={wall.width}
                                  aria-invalid={
                                    errors[widthKey] ? true : undefined
                                  }
                                  onChange={(event) =>
                                    setWall(index, "width", event.target.value)
                                  }
                                  className="h-12 w-full border border-silver bg-white pr-9 pl-4 outline-none placeholder:text-steel hover:border-steel focus:border-carbon aria-invalid:border-error aria-invalid:bg-[#fdf6f5]"
                                />
                                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-steel">
                                  ft
                                </span>
                              </div>
                              <span className="text-steel" aria-hidden="true">
                                ×
                              </span>
                              <div
                                data-field={heightKey}
                                className="relative flex-1"
                              >
                                <input
                                  aria-label={`Wall ${index + 1} height in feet`}
                                  inputMode="decimal"
                                  placeholder="Height"
                                  value={wall.height}
                                  aria-invalid={
                                    errors[heightKey] ? true : undefined
                                  }
                                  onChange={(event) =>
                                    setWall(index, "height", event.target.value)
                                  }
                                  className="h-12 w-full border border-silver bg-white pr-9 pl-4 outline-none placeholder:text-steel hover:border-steel focus:border-carbon aria-invalid:border-error aria-invalid:bg-[#fdf6f5]"
                                />
                                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-steel">
                                  ft
                                </span>
                              </div>
                              {values.walls.length > 1 ? (
                                <button
                                  type="button"
                                  onClick={() => removeWall(index)}
                                  aria-label={`Remove wall ${index + 1}`}
                                  className="flex size-12 shrink-0 items-center justify-center text-slate transition-colors hover:bg-paper hover:text-error"
                                >
                                  <Trash2 className="size-4" />
                                </button>
                              ) : null}
                            </div>
                            <div className="pl-16 sm:pl-[4.25rem]">
                              <FieldError
                                id={`wall-${index}-error`}
                                message={wallError}
                              />
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                    {values.walls.length < MAX_WALLS ? (
                      <button
                        type="button"
                        onClick={addWall}
                        className="mt-4 inline-flex h-10 items-center gap-2 border border-dashed border-steel px-4 text-sm font-semibold text-carbon transition-colors hover:border-carbon hover:bg-paper"
                      >
                        <Plus className="size-4" aria-hidden="true" />
                        Add another wall
                      </button>
                    ) : null}
                  </fieldset>
                  <div className="mt-4">
                    <CheckboxField
                      name="wallsUnsure"
                      compact
                      checked={values.wallsUnsure}
                      onCheckedChange={(checked) => {
                        set("wallsUnsure", checked);
                        if (checked) clearWallErrors();
                      }}
                    >
                      I'm not sure
                    </CheckboxField>
                  </div>
                </fieldset>

                <ChoiceField
                  name="hasWallpaper"
                  legend="Do you already have the wallpaper?"
                  options={yesNoOptions}
                  value={values.hasWallpaper}
                  error={errors.hasWallpaper}
                  onValueChange={(value) =>
                    set("hasWallpaper", value as QuoteValues["hasWallpaper"])
                  }
                >
                  {values.hasWallpaper === "no" ? (
                    <div className="mt-4 animate-in border-l-2 border-carbon bg-paper p-5 text-[0.95rem] leading-relaxed text-slate duration-300 fade-in-0">
                      <p>
                        Here are our recommended retailers for purchasing your
                        wallpaper:
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {retailers.map((retailer) => (
                          <li key={retailer.name}>
                            <a
                              href={retailer.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 border border-silver bg-white px-3 py-2 text-sm font-semibold text-carbon transition-colors hover:border-carbon"
                            >
                              {retailer.name}
                              <span className="font-normal text-steel">
                                {retailer.domain}
                              </span>
                              <ExternalLink
                                className="size-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4">
                        Not sure how many rolls to buy? We'll help you calculate
                        once we have your measurements.
                      </p>
                    </div>
                  ) : null}
                </ChoiceField>

                <ChoiceField
                  name="removal"
                  legend="Is there old wallpaper that needs to be removed?"
                  options={yesNoOptions}
                  value={values.removal}
                  error={errors.removal}
                  onValueChange={(value) =>
                    set("removal", value as QuoteValues["removal"])
                  }
                />

                <ChoiceField
                  name="surface"
                  legend="What are your walls like?"
                  options={surfaceOptions}
                  value={values.surface}
                  error={errors.surface}
                  onValueChange={(value) =>
                    set("surface", value as QuoteValues["surface"])
                  }
                />

                <TextAreaField
                  name="details"
                  label="Additional Details"
                  optional
                  maxLength={DETAILS_MAX}
                  placeholder="Room type, wallpaper brand, deadlines, anything that helps us understand your project."
                  value={values.details}
                  error={errors.details}
                  onValueChange={(value) => set("details", value)}
                />
              </>
            ) : null}

            {step === 3 ? (
              <>
                <ChoiceField
                  name="source"
                  legend="How did you hear about us?"
                  optional
                  allowClear
                  options={sourceOptions}
                  value={values.source}
                  error={errors.source}
                  onValueChange={(value) =>
                    set("source", value as QuoteValues["source"])
                  }
                >
                  {values.source === "other" ? (
                    <TextField
                      name="sourceOther"
                      label="How did you hear about RT Wallpapers?"
                      optional
                      autoFocus
                      placeholder="e.g. a friend, a store, an event…"
                      maxLength={TEXT_MAX}
                      value={values.sourceOther}
                      error={errors.sourceOther}
                      onValueChange={(value) => set("sourceOther", value)}
                      className="mt-4 animate-in duration-300 fade-in-0"
                    />
                  ) : null}
                </ChoiceField>
                <CheckboxField
                  name="consent"
                  checked={values.consent}
                  error={errors.consent}
                  onCheckedChange={(checked) => set("consent", checked)}
                >
                  I agree to be contacted by phone, text or email about my quote
                  request.
                </CheckboxField>
              </>
            ) : null}
          </div>

          {status === "error" ? (
            <p
              role="alert"
              className="mt-8 border-l-2 border-error bg-[#fdf6f5] p-4 text-sm leading-relaxed text-error"
            >
              Sorry, we couldn't send your request right now. Please try again,
              or call or text us at{" "}
              <a href={site.phoneHref} className="font-semibold underline">
                {site.phone}
              </a>
              .
            </p>
          ) : null}

          <div
            className={cn(
              "mt-10 flex flex-col-reverse gap-3 border-t border-silver pt-8 sm:flex-row sm:items-center",
              step > 0 ? "sm:justify-between" : "sm:justify-end",
            )}
          >
            {step > 0 ? (
              <Button
                type="button"
                variant="outline"
                onClick={back}
                disabled={status === "sending"}
              >
                <ArrowLeft />
                Back
              </Button>
            ) : null}
            {step < 3 ? (
              <Button type="submit">
                Next
                <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
              </Button>
            ) : (
              <Button type="submit" disabled={status === "sending"}>
                {status === "sending" ? (
                  <>
                    <LoaderCircle className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send My Quote Request
                    <Send />
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
