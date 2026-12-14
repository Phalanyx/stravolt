import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react";

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  size?: "md" | "sm";
  variant?: "primary" | "quiet";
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
  const text = size === "md" ? "button-md" : "button-sm";
  const shape =
    variant === "primary"
      ? "bg-[#c9f24d] text-black hover:brightness-105"
      : "border border-[#313131] text-white hover:bg-[#1f1f1f]";

  return (
    <a
      href={href}
      onClick={onClick}
      className={`${text} ${shape} inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${className}`}
    >
      <span>{children}</span>
      {showArrow ? <ArrowRight size={16} weight="bold" aria-hidden="true" /> : null}
    </a>
  );
}
