import Hero from "@/components/home/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/home/Stats";
import ServicesScroller from "@/components/home/ServicesScroller";
import ComeToYou from "@/components/home/ComeToYou";
import HowItWorks from "@/components/home/HowItWorks";
import AreasSection from "@/components/AreasSection";
import PricingCards from "@/components/PricingCards";
import Testimonials from "@/components/Testimonials";
import FAQList from "@/components/FAQList";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { Reveal } from "@/components/motion/Reveal";
import { trustPoints } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={trustPoints} />
      <Stats />
      <ServicesScroller />
      <ComeToYou />
      <HowItWorks />
      <AreasSection />

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Transparent pricing" title="Clear prices, quoted before we travel." accent={["before"]} />
            <Reveal><Button href="/pricing" variant="outline">Full pricing details</Button></Reveal>
          </div>
          <PricingCards />
        </div>
      </section>

      <Testimonials />

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Questions" title="What people ask before booking." accent={["before"]} intro="Short answers to the questions we hear most. Still unsure? Call and speak with a notary directly." />
            <Reveal delay={0.2} className="mt-8"><Button href="/faq" variant="navy">See all FAQs</Button></Reveal>
          </div>
          <FAQList limit={5} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
