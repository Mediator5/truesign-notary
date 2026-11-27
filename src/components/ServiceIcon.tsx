import { Home, KeyRound, Scale, Hospital, Briefcase, PenLine, Car, Landmark, type LucideIcon } from "lucide-react";
import type { Service } from "@/lib/content";

const map: Record<Service["icon"], LucideIcon> = {
  home: Home,
  key: KeyRound,
  scale: Scale,
  hospital: Hospital,
  briefcase: Briefcase,
  pen: PenLine,
  car: Car,
  landmark: Landmark,
};

export default function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden />;
}
