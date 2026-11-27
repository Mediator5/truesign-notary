import SplitText from "./motion/SplitText";
import { Reveal } from "./motion/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  accent = [],
  intro,
  center = false,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string[];
  intro?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <Reveal><span className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</span></Reveal>
      <h2 className={`mt-5 text-3xl font-medium leading-[1.08] sm:text-4xl md:text-5xl ${dark ? "text-white" : "text-navy-950"}`}>
        <SplitText text={title} accent={accent} accentClassName={dark ? "italic text-gold-400" : "italic text-teal-600"} />
      </h2>
      {intro && (
        <Reveal delay={0.2}>
          <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-navy-900/70"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
