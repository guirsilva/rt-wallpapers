/* Somente servidor: monta o e-mail com o pedido de orçamento. */
import {
  parseDecimal,
  type QuoteValues,
  sourceOptions,
  surfaceOptions,
  yesNoOptions,
} from "@/lib/quote";

type Row = { label: string; value: string };

function labelOf(
  options: readonly { value: string; label: string }[],
  value: string,
): string {
  return options.find((option) => option.value === value)?.label ?? "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatFeet(value: string): string {
  return `${parseDecimal(value).toLocaleString("en-US", { maximumFractionDigits: 2 })} ft`;
}

export function buildQuoteEmail(v: QuoteValues) {
  const walls = v.walls.map((wall, index) => {
    const area = parseDecimal(wall.width) * parseDecimal(wall.height);
    return `Wall ${index + 1}: ${formatFeet(wall.width)} × ${formatFeet(wall.height)} (${area.toLocaleString("en-US", { maximumFractionDigits: 1 })} sq ft)`;
  });
  const totalArea = v.walls.reduce(
    (sum, wall) => sum + parseDecimal(wall.width) * parseDecimal(wall.height),
    0,
  );
  const address = [v.street, v.unit, `${v.city.trim()} ${v.zip.trim()}`]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(", ");

  const sections: { title: string; rows: Row[] }[] = [
    {
      title: "Contact",
      rows: [
        { label: "Full name", value: v.fullName },
        { label: "Phone", value: v.phone },
        { label: "E-mail", value: v.email },
      ],
    },
    {
      title: "Location",
      rows: [
        { label: "Street address", value: v.street },
        { label: "Apartment, suite, unit", value: v.unit },
        { label: "City", value: v.city },
        { label: "ZIP code", value: v.zip },
      ],
    },
    {
      title: "Project",
      rows: [
        ...(v.wallsUnsure
          ? [
              {
                label: "Walls (width × height)",
                value: "I'm not sure (client needs help with measurements)",
              },
            ]
          : [
              { label: "Walls (width × height)", value: walls.join("\n") },
              {
                label: "Total area",
                value: `${totalArea.toLocaleString("en-US", { maximumFractionDigits: 1 })} sq ft`,
              },
            ]),
        {
          label: "Already has the wallpaper?",
          value: labelOf(yesNoOptions, v.hasWallpaper),
        },
        {
          label: "Old wallpaper to remove?",
          value: labelOf(yesNoOptions, v.removal),
        },
        { label: "Walls", value: labelOf(surfaceOptions, v.surface) },
        { label: "Additional details", value: v.details },
      ],
    },
    {
      title: "Final",
      rows: [
        {
          label: "How did you hear about us?",
          value:
            v.source === "other" && v.sourceOther.trim()
              ? `Other: ${v.sourceOther.trim()}`
              : labelOf(sourceOptions, v.source),
        },
        { label: "Consent to be contacted", value: v.consent ? "Yes" : "No" },
      ],
    },
  ].map((section) => ({
    ...section,
    rows: section.rows
      .map((row) => ({ ...row, value: row.value.trim() }))
      .filter((row) => row.value !== ""),
  }));

  const name = v.fullName.replace(/\s+/g, " ").trim().slice(0, 100);

  const text = [
    `New quote request: ${name}`,
    `Address: ${address}`,
    ...sections.map(
      (section) =>
        `\n== ${section.title} ==\n${section.rows.map((row) => `${row.label}:\n${row.value}`).join("\n\n")}`,
    ),
  ].join("\n");

  const html = `<div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5;color:#111111;max-width:640px">
<h1 style="font-size:20px;margin:0 0 4px">New quote request</h1>
<p style="margin:0 0 24px;color:#4a4a4a">${escapeHtml(name)} · ${escapeHtml(address)}</p>
${sections
  .map(
    (section) =>
      `<h2 style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8a8a8a;border-top:1px solid #d9d9d9;padding-top:16px;margin:24px 0 12px">${escapeHtml(section.title)}</h2>${section.rows
        .map(
          (row) =>
            `<p style="margin:0 0 12px"><strong>${escapeHtml(row.label)}</strong><br>${escapeHtml(row.value).replace(/\r?\n/g, "<br>")}</p>`,
        )
        .join("")}`,
  )
  .join("")}
</div>`;

  return {
    subject: `Quote request — ${name} (${v.city.trim()})`,
    replyTo: v.email.trim(),
    text,
    html,
  };
}
