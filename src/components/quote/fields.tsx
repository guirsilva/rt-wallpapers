"use client";

import { Check, CircleAlert } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-2 flex items-center gap-1.5 text-sm font-medium text-error"
    >
      <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor?: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 flex items-baseline justify-between gap-3 text-[0.92rem] font-semibold text-carbon"
    >
      <span>{children}</span>
      {optional ? (
        <span className="text-xs font-normal text-steel">Optional</span>
      ) : null}
    </label>
  );
}

const controlClass =
  "w-full border border-silver bg-white px-4 text-[1rem] text-carbon transition-colors outline-none placeholder:text-steel hover:border-steel focus:border-carbon focus:ring-0 aria-invalid:border-error aria-invalid:bg-[#fdf6f5]";

type TextFieldProps = Omit<ComponentProps<"input">, "onChange"> & {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  onValueChange: (value: string) => void;
};

export function TextField({
  name,
  label,
  error,
  optional,
  onValueChange,
  className,
  ...props
}: TextFieldProps) {
  const id = `field-${name}`;
  return (
    <div className={className} data-field={name}>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(controlClass, "h-12")}
        {...props}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

type TextAreaFieldProps = Omit<ComponentProps<"textarea">, "onChange"> & {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  maxLength: number;
  value: string;
  onValueChange: (value: string) => void;
};

export function TextAreaField({
  name,
  label,
  error,
  optional,
  maxLength,
  value,
  onValueChange,
  ...props
}: TextAreaFieldProps) {
  const id = `field-${name}`;
  return (
    <div data-field={name}>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <textarea
        id={id}
        name={name}
        value={value}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-count${error ? ` ${id}-error` : ""}`}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(controlClass, "min-h-32 resize-y py-3 leading-relaxed")}
        {...props}
      />
      <div className="flex items-start justify-between gap-4">
        <FieldError id={`${id}-error`} message={error} />
        <p
          id={`${id}-count`}
          className="mt-2 ml-auto text-xs text-steel tabular-nums"
        >
          {value.length}/{maxLength}
        </p>
      </div>
    </div>
  );
}

type Option = { readonly value: string; readonly label: string };

type ChoiceFieldProps = {
  name: string;
  legend: string;
  options: readonly Option[];
  value: string;
  error?: string;
  optional?: boolean;
  onValueChange: (value: string) => void;
  /** Permite desmarcar clicando de novo (perguntas opcionais). */
  allowClear?: boolean;
  children?: ReactNode;
};

/** Grupo de opções (rádio) em botões retangulares. */
export function ChoiceField({
  name,
  legend,
  options,
  value,
  error,
  optional,
  onValueChange,
  allowClear,
  children,
}: ChoiceFieldProps) {
  const errorId = `field-${name}-error`;
  return (
    <fieldset
      data-field={name}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="mb-3 flex w-full items-baseline justify-between gap-3 text-[0.92rem] font-semibold text-carbon">
        <span>{legend}</span>
        {optional ? (
          <span className="text-xs font-normal text-steel">Optional</span>
        ) : null}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const checked = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "relative flex h-12 min-w-24 cursor-pointer items-center gap-3 border px-4 text-[0.95rem] font-medium transition-colors select-none",
                "has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40",
                checked
                  ? "border-carbon bg-carbon text-white"
                  : error
                    ? "border-error bg-white text-carbon hover:border-carbon"
                    : "border-silver bg-white text-carbon hover:border-carbon",
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onValueChange(option.value)}
                onClick={() => {
                  if (allowClear && checked) onValueChange("");
                }}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center border",
                  checked ? "border-white" : "border-steel",
                )}
              >
                {checked ? <span className="size-2 bg-white" /> : null}
              </span>
              {option.label}
            </label>
          );
        })}
      </div>
      <FieldError id={errorId} message={error} />
      {children}
    </fieldset>
  );
}

type CheckboxFieldProps = {
  name: string;
  checked: boolean;
  error?: string;
  onCheckedChange: (checked: boolean) => void;
  children: ReactNode;
  /** Sem a caixa em volta: só o quadradinho e o texto. */
  compact?: boolean;
};

/** Caixa de seleção; contorno vermelho quando falta marcar (consentimento). */
export function CheckboxField({
  name,
  checked,
  error,
  onCheckedChange,
  children,
  compact,
}: CheckboxFieldProps) {
  const id = `field-${name}`;
  return (
    <div data-field={name}>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer items-start transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40",
          compact
            ? "inline-flex gap-3 py-1 font-medium text-carbon"
            : "gap-4 border p-4",
          !compact &&
            (error
              ? "border-error bg-[#fdf6f5] text-error"
              : "border-silver bg-white text-carbon hover:border-steel"),
        )}
      >
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={(event) => onCheckedChange(event.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 flex size-5 shrink-0 items-center justify-center border-2 transition-colors",
            checked
              ? "border-carbon bg-carbon text-white"
              : error
                ? "border-error bg-white"
                : "border-steel bg-white",
          )}
        >
          {checked ? <Check className="size-3.5" strokeWidth={3} /> : null}
        </span>
        <span className="text-[0.95rem] leading-relaxed">{children}</span>
      </label>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
