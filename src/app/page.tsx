import { Faq } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { OurWork } from "@/components/home/our-work";
import { ServiceAreas } from "@/components/home/service-areas";
import { Services } from "@/components/home/services";
import { Testimonials } from "@/components/home/testimonials";
import { TrustStrip } from "@/components/home/trust-strip";
import { WallpaperBackdrop } from "@/components/home/wallpaper-backdrop";
import { WhyUs } from "@/components/home/why-us";

export default function HomePage() {
  return (
    <div className="relative">
      <WallpaperBackdrop />
      {/* Painéis sobre a parede: o papel aparece nas margens e entre eles */}
      <div className="relative flex flex-col gap-8 px-4 pb-16 sm:gap-12 sm:px-8 sm:pb-24">
        <Hero />
        <TrustStrip />
        <Services />
        <OurWork />
        <HowItWorks />
        <WhyUs />
        <Testimonials />
        <ServiceAreas />
        <Faq />
        <FinalCta />
      </div>
    </div>
  );
}
