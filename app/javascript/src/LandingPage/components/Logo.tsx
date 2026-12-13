import { Lightning } from "@phosphor-icons/react";

export default function Logo({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-lg text-white"
      aria-label="Stravolt home"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#313131] bg-[#181818] text-[#c9f24d]">
        <Lightning size={14} weight="fill" aria-hidden="true" />
      </span>
      <span className="title-2 text-white">Stravolt</span>
    </a>
  );
}
