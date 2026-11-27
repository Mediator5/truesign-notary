import Image from "next/image";
import SplitText from "./motion/SplitText";
import { Reveal } from "./motion/Reveal";
import { unsplash, type Img } from "@/lib/images";
import type { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  title,
  accent = [],
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string[];
  intro: string;
  image: Img;
  children?: ReactNode;
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-navy-950 text-white">
      <Image src={unsplash(image.id, 2000)} alt={image.alt} fill priority sizes="100vw" className="-z-20 object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
      <div className="absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full bg-teal-500/30 blur-[100px]" />
      <div className="container-x py-24 md:py-32">
        <Reveal><span className="eyebrow-dark">{eyebrow}</span></Reveal>
        <h1 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
          <SplitText text={title} accent={accent} accentClassName="italic text-gold-400" immediate />
        </h1>
        <Reveal delay={0.35}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>
        </Reveal>
        {children && <Reveal delay={0.5} className="mt-9">{children}</Reveal>}
      </div>
    </section>
  );
}
