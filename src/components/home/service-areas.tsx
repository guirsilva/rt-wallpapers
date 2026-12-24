import { MapPin } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { SectionHeading } from "@/components/shared/section-heading";

const cities = [
  "Houston",
  "Katy",
  "Cypress",
  "Fulshear",
  "The Woodlands",
  "Spring",
  "Tomball",
  "Bellaire",
  "Austin",
  "San Antonio",
  "Dallas",
];

export function ServiceAreas() {
  return (
    <Panel tone="paper" aria-labelledby="areas-title">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="areas-title"
            kicker="Service areas"
            title="Proudly Serving Houston & Across Texas"
          />
          <p className="mt-6 text-[1.05rem] leading-relaxed text-slate">
            Don't see your city? Reach out. We work in other areas too.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-px self-start border border-silver bg-silver sm:grid-cols-3">
          {cities.map((city) => (
            <li
              key={city}
              className="flex items-center gap-2.5 bg-white px-4 py-4 text-[0.95rem] font-medium"
            >
              <MapPin
                className="size-4 shrink-0 text-steel"
                aria-hidden="true"
              />
              {city}
            </li>
          ))}
          <li className="flex items-center bg-carbon px-4 py-4 text-sm font-medium text-white">
            + other cities in Texas
          </li>
        </ul>
      </div>
    </Panel>
  );
}
