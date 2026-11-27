import CountUp from "../motion/CountUp";
import { Stagger, StaggerItem } from "../motion/Reveal";
import { stats } from "@/lib/site";

export default function Stats() {
  return (
    <section className="border-y border-navy-900/10 bg-white">
      <Stagger className="container-x grid grid-cols-2 divide-navy-900/10 py-12 md:grid-cols-4 md:divide-x">
        {stats.map((s) => (
          <StaggerItem key={s.label} className="px-4 py-4 text-center">
            <p className="font-display text-4xl font-medium text-navy-950 md:text-6xl">
              <CountUp to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
            </p>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.12em] text-navy-900/55">{s.label}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
