import type { Metadata } from "next";
import { CalendarCheck, Phone, Car, Clock, Route } from "lucide-react";
import PageHero from "@/components/PageHero";
import AreasSection from "@/components/AreasSection";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/Reveal";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Service Areas",
  description: `Mobile notary service across Atlanta, Decatur, Marietta, Sandy Springs, Alpharetta and the wider ${site.region}.`,
};

const zones = [
  { icon: Clock, title: "Inside the Perimeter", body: "Atlanta, Decatur, East Point, College Park and nearby. Same-day arrivals in about 60–90 minutes.", fee: "Standard travel" },
  { icon: Route, title: "Inner suburbs", body: "Marietta, Smyrna, Sandy Springs, Dunwoody and Stone Mountain. Most same-day requests covered.", fee: "+$15 travel" },
  { icon: Car, title: "Outer metro", body: "Alpharetta, Roswell, Kennesaw, Duluth, Lawrenceville, McDonough and Peachtree City.", fee: "+$25–$40 travel" },
];

export default function AreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title={`Wherever you are in metro ${site.city}.`}
        accent={[site.city + "."]}
        intro="Our notaries live and work across the region, which keeps arrival times short. Use your city below to start a booking, or call if you are just outside our map."
        image={img.skyline}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/book" size="lg"><CalendarCheck className="h-5 w-5" /> Check availability</Button>
          <Button href={site.phoneHref} variant="outline-light" size="lg"><Phone className="h-5 w-5" /> {site.phone}</Button>
        </div>
      </PageHero>

      <AreasSection full />

      <section className="bg-sand py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Travel zones" title="Simple travel zones, stated upfront." accent={["upfront."]} />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {zones.map(({ icon: Icon, title, body, fee }) => (
              <StaggerItem key={title} className="rounded-[28px] bg-white p-8 transition-transform duration-500 hover:-translate-y-2">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-950 text-gold-400"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-6 text-2xl font-medium text-navy-950">{title}</h3>
                <p className="mt-3 text-navy-900/70">{body}</p>
                <p className="mt-6 inline-block rounded-full bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-600">{fee}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-14 overflow-hidden rounded-[28px] border border-navy-900/10 bg-white">
            <iframe
              title={`Map of ${site.region}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.city + ", " + site.state)}&z=9&output=embed`}
              className="h-[420px] w-full grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>

      <CTASection title="Just outside our map? We may still come today." accent={["today."]} />
    </>
  );
}
