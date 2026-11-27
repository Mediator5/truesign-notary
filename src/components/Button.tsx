import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "gold" | "navy" | "outline" | "outline-light" | "ghost-light";

const styles: Record<Variant, string> = {
  gold: "bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-[0_14px_34px_-14px_rgba(226,169,59,0.9)]",
  navy: "bg-navy-950 text-white hover:bg-navy-800 shadow-[0_14px_34px_-14px_rgba(11,20,38,0.7)]",
  outline: "border border-navy-900/20 text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-white",
  "outline-light": "border border-white/25 text-white hover:bg-white hover:text-navy-950",
  "ghost-light": "bg-white/10 text-white hover:bg-white/20 backdrop-blur",
};

export default function Button({
  href,
  children,
  variant = "gold",
  className = "",
  size = "md",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  size?: "md" | "lg";
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const sizing = size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-sm";
  const cls = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 active:scale-[0.98] ${sizing} ${styles[variant]} ${className}`;
  const external = href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("sms:") || href.startsWith("http");
  if (external) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
