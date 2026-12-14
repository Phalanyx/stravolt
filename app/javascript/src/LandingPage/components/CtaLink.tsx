import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react";

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  size?: "md" | "sm";
  variant?: "primary" | "quiet" | "inverse";
  showArrow?: boolean;
  className?: string;
  onClick?: () => void;
};

export default function CtaLink({
  href,
  children,
  size = "md",
  variant = "primary",
  showArrow = false,
  className = "",
  onClick,
}: CtaLinkProps) {
  const text = size === "md" ? "button-md px-6 py-3" : "button-sm px-4 py-2.5";
  const shape =
    variant === "primary"
      ? "border border-black bg-black text-white hover:bg-[#1f2937] hover:border-[#1f2937]"
      : variant === "inverse"
        ? "border border-white bg-white text-black hover:bg-white/90"
        : "border border-black bg-transparent text-[#111827] hover:bg-black hover:text-white";

  return (
    <a
      href={href}
      onClick={onClick}
      className={`${text} ${shape} inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:scale-[0.98] ${className}`}
    >
      <span>{children}</span>
      {showArrow ? <ArrowRight size={16} weight="bold" aria-hidden="true" /> : null}
    </a>
  );
}
