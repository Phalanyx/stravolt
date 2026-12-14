import { Lightning } from "@phosphor-icons/react";

export default function Logo({ href, inverse = false }: { href: string; inverse?: boolean }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-full ${inverse ? "text-white" : "text-[#111827]"}`}
      aria-label="Stravolt home"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-md ${
          inverse ? "bg-white text-black" : "bg-black text-white"
        }`}
      >
        <Lightning size={14} weight="fill" aria-hidden="true" />
      </span>
      <span className="title-2">Stravolt</span>
    </a>
  );
}
