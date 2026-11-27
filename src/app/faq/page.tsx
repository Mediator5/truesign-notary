import type { Metadata } from "next";
import { Phone, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import FAQList from "@/components/FAQList";
import CTASection from "@/components/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { faqs } from "@/lib/content";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about mobile notary appointments, ID requirements, hospital visits, witnesses, pricing and payment.",
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero
        eyebrow="FAQ"
        title="Answers before you book."
        accent={["before"]}
        intro="What to bring, how quickly we arrive, and what a notary can and cannot do."
        image={img.seniorLaptop}
      />
      <section className="py-24 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
          <FAQList />
          <Reveal className="h-fit rounded-[28px] bg-navy-950 p-8 text-white lg:sticky lg:top-28">
            <h2 className="text-2xl font-medium">Still have a question?</h2>
            <p className="mt-3 text-white/70">Speak with a notary directly. We answer calls 7 days a week.</p>
            <a href={site.phoneHref} className="mt-6 flex items-center justify-center gap-2 rounded-full bg-gold-500 py-3.5 font-semibold text-navy-950"><Phone className="h-4 w-4" /> {site.phone}</a>
            <a href={`mailto:${site.email}`} className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/20 py-3.5 font-semibold"><Mail className="h-4 w-4" /> Email us</a>
          </Reveal>
        </div>
      </section>
      <CTASection />
    </>
  );
}
