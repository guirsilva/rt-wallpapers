/*
 * Formulário "Get Your Free Quote": valores, etapas e validação.
 * Usado no navegador (etapa a etapa) e de novo no servidor, antes do envio.
 */

export const TEXT_MAX = 100;
export const DETAILS_MAX = 700;
export const MAX_WALLS = 20;

export type YesNo = "" | "yes" | "no";
export type Surface = "" | "smooth" | "textured" | "not-sure";
export type Source = "" | "instagram" | "google" | "referral" | "other";

export type Wall = { width: string; height: string };

export type QuoteValues = {
  fullName: string;
  phone: string;
  email: string;
  street: string;
  unit: string;
  city: string;
  zip: string;
  walls: Wall[];
  /** "I'm not sure": a pessoa não sabe as medidas; as paredes são ignoradas. */
  wallsUnsure: boolean;
  hasWallpaper: YesNo;
  removal: YesNo;
  surface: Surface;
  details: string;
  source: Source;
  /** Texto livre quando a origem é "Other". */
  sourceOther: string;
  consent: boolean;
};

export const initialValues: QuoteValues = {
  fullName: "",
  phone: "",
  email: "",
  street: "",
  unit: "",
  city: "",
  zip: "",
  walls: [{ width: "", height: "" }],
  wallsUnsure: false,
  hasWallpaper: "",
  removal: "",
  surface: "",
  details: "",
  source: "",
  sourceOther: "",
  consent: false,
};

export const steps = [
  { id: "contact", label: "Contact" },
  { id: "location", label: "Location" },
  { id: "project", label: "Project" },
  { id: "final", label: "Final" },
] as const;

export type StepIndex = 0 | 1 | 2 | 3;

export const yesNoOptions = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
] as const;

export const surfaceOptions = [
  { value: "smooth", label: "Smooth" },
  { value: "textured", label: "Textured" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const sourceOptions = [
  { value: "instagram", label: "Instagram" },
  { value: "google", label: "Google" },
  { value: "referral", label: "Referral" },
  { value: "other", label: "Other" },
] as const;

/** Chave do erro de cada campo; nas paredes, `walls.0.width` etc. */
export type QuoteErrors = Partial<Record<string, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Só números e os sinais comuns de telefone: ( ) - + . e espaço. */
export const PHONE_ALLOWED = /^[0-9()+\-.\s]+$/;
const ZIP = /^\d{5}(-\d{4})?$/;
const DECIMAL = /^\d{1,4}([.,]\d{1,2})?$/;

/** Remove do telefone tudo que não for número ou sinal permitido. */
export function sanitizePhone(value: string): string {
  return value.replace(/[^0-9()+\-.\s]/g, "").slice(0, TEXT_MAX);
}

/** Mantém só números e um separador decimal. */
export function sanitizeDecimal(value: string): string {
  const cleaned = value.replace(/[^0-9.,]/g, "");
  const match = cleaned.match(/^(\d*)([.,]?)(\d*)/);
  if (!match) return "";
  const [, whole = "", separator = "", fraction = ""] = match;
  return `${whole.slice(0, 4)}${separator}${fraction.slice(0, 2)}`;
}

export function parseDecimal(value: string): number {
  return Number(value.replace(",", "."));
}

const messages = {
  required: "This field is required.",
  tooLong: (max: number) => `Please use ${max} characters or fewer.`,
  email: "Please enter a valid email address.",
  phone: "Use numbers only (spaces, ( ), - and + are fine).",
  phoneShort: "Please enter a complete phone number.",
  zip: "Please enter a valid ZIP code (e.g. 77002).",
  measure: "Enter a number in feet (e.g. 10.5).",
  choose: "Please choose an option.",
  consent: "Please check the box to continue.",
};

function text(
  errors: QuoteErrors,
  name: string,
  value: string,
  { required = true, max = TEXT_MAX } = {},
) {
  const trimmed = value.trim();
  if (required && !trimmed) errors[name] = messages.required;
  else if (value.length > max) errors[name] = messages.tooLong(max);
}

export function validateStep(step: StepIndex, v: QuoteValues): QuoteErrors {
  const errors: QuoteErrors = {};

  if (step === 0) {
    text(errors, "fullName", v.fullName);
    text(errors, "phone", v.phone);
    if (!errors.phone) {
      if (!PHONE_ALLOWED.test(v.phone)) errors.phone = messages.phone;
      else if (v.phone.replace(/\D/g, "").length < 7)
        errors.phone = messages.phoneShort;
    }
    text(errors, "email", v.email);
    if (!errors.email && !EMAIL.test(v.email.trim()))
      errors.email = messages.email;
  }

  if (step === 1) {
    text(errors, "street", v.street);
    text(errors, "unit", v.unit, { required: false });
    text(errors, "city", v.city);
    text(errors, "zip", v.zip);
    if (!errors.zip && !ZIP.test(v.zip.trim())) errors.zip = messages.zip;
  }

  if (step === 2) {
    // com "I'm not sure" marcado, as medidas não são pedidas
    const walls = v.wallsUnsure ? [] : v.walls.slice(0, MAX_WALLS);
    if (!v.wallsUnsure && walls.length === 0)
      errors["walls.0.width"] = messages.required;
    walls.forEach((wall, index) => {
      for (const side of ["width", "height"] as const) {
        const key = `walls.${index}.${side}`;
        const raw = wall[side].trim();
        if (!raw) errors[key] = messages.required;
        else if (!DECIMAL.test(raw) || parseDecimal(raw) <= 0)
          errors[key] = messages.measure;
      }
    });
    if (!["yes", "no"].includes(v.hasWallpaper))
      errors.hasWallpaper = messages.choose;
    if (!["yes", "no"].includes(v.removal)) errors.removal = messages.choose;
    if (!["smooth", "textured", "not-sure"].includes(v.surface))
      errors.surface = messages.choose;
    text(errors, "details", v.details, { required: false, max: DETAILS_MAX });
  }

  if (step === 3) {
    if (v.source && !sourceOptions.some((o) => o.value === v.source))
      errors.source = messages.choose;
    if (v.source === "other")
      text(errors, "sourceOther", v.sourceOther, { required: false });
    if (v.consent !== true) errors.consent = messages.consent;
  }

  return errors;
}

export function validateAll(v: QuoteValues): QuoteErrors {
  return Object.assign(
    {},
    ...([0, 1, 2, 3] as const).map((step) => validateStep(step, v)),
  );
}

export function hasErrors(errors: QuoteErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** Lê um corpo JSON qualquer como valores do formulário (para o servidor). */
export function coerceValues(input: unknown): QuoteValues | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const str = (key: string) =>
    typeof raw[key] === "string" ? (raw[key] as string) : "";
  const walls = Array.isArray(raw.walls)
    ? raw.walls.slice(0, MAX_WALLS).map((wall) => {
        const w = (wall ?? {}) as Record<string, unknown>;
        return {
          width: typeof w.width === "string" ? w.width : "",
          height: typeof w.height === "string" ? w.height : "",
        };
      })
    : [];
  return {
    fullName: str("fullName"),
    phone: str("phone"),
    email: str("email"),
    street: str("street"),
    unit: str("unit"),
    city: str("city"),
    zip: str("zip"),
    walls,
    wallsUnsure: raw.wallsUnsure === true,
    hasWallpaper: str("hasWallpaper") as YesNo,
    removal: str("removal") as YesNo,
    surface: str("surface") as Surface,
    details: str("details"),
    source: str("source") as Source,
    sourceOther: str("source") === "other" ? str("sourceOther") : "",
    consent: raw.consent === true,
  };
}

/** Primeiro nome, para a mensagem de agradecimento. */
export function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? "";
}
