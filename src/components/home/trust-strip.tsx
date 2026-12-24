import { Award, ClipboardCheck, House, Ruler } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { Reveal } from "@/components/shared/reveal";

const items = [
  {
    icon: Award,
    title: "22 Years of Experience",
    text: "18 in Brazil, 4 in the US",
  },
  {
    icon: ClipboardCheck,
    title: "Free Quotes",
    text: "Send your information, get a price",
  },
  {
    icon: Ruler,
    title: "Seamless Finish",
    text: "Invisible joints, perfectly matched patterns",
  },
  {
    icon: House,
    title: "Clean & Careful",
    text: "We treat your home like our own",
  },
];

/** Linha de confiança logo abaixo da abertura. */
export function TrustStrip() {
  return (
    <Panel aria-label="Why clients trust us" className="py-0 sm:py-0">
      <p className="border-b border-silver py-5 text-center text-[0.8rem] font-semibold tracking-[0.16em] text-slate uppercase">
        22 Years of Experience
        <span className="mx-3 text-steel" aria-hidden="true">
          ·
        </span>
        Houston, Austin, San Antonio, Dallas &amp; Brazil
      </p>
      <ul className="-mx-6 grid gap-px bg-silver sm:-mx-12 sm:grid-cols-2 lg:-mx-16 lg:grid-cols-4">
        {items.map((item, index) => (
          <li key={item.title} className="bg-white">
            <Reveal
              delay={index * 80}
              className="flex gap-4 px-6 py-7 sm:px-10 lg:flex-col lg:px-8 lg:py-9"
            >
              <span className="flex size-11 shrink-0 items-center justify-center bg-carbon text-white">
                <item.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-lg">{item.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-slate">
                  {item.text}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
