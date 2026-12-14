import { useEffect, useRef, useState } from "react";
import { X } from "@phosphor-icons/react";
import { navItems, type LandingProps } from "../data";
import { useActiveSection, useBodyScrollLock } from "../hooks";
import CtaLink from "./CtaLink";
import Logo from "./Logo";

export default function Nav({
  signedIn,
  paths,
}: {
  signedIn: boolean;
  paths: Pick<LandingProps, "rootPath" | "signUpPath" | "signInPath" | "dashboardPath">;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const active = useActiveSection(navItems.map((item) => item.id));

  useBodyScrollLock(open);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (query.matches) setOpen(false);
    };

    query.addEventListener("change", closeOnDesktop);

    return () => query.removeEventListener("change", closeOnDesktop);
  }, []);

  const primaryHref = signedIn ? paths.dashboardPath : paths.signUpPath;
  const primaryLabel = signedIn ? "Open dashboard" : "Connect your Tesla";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black bg-white">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
        >
          <Logo href={paths.rootPath} />

          <ul className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`caption-1 inline-flex items-center gap-2 border-b pb-0.5 transition-colors duration-200 ${
                      isActive
                        ? "border-black text-black"
                        : "border-transparent text-[#4b5563] hover:border-black hover:text-black"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-4">
            {!signedIn ? (
              <a
                href={paths.signInPath}
                className="caption-1 hidden text-[#4b5563] transition-colors duration-200 hover:text-black md:inline-flex"
              >
                Sign in
              </a>
            ) : null}

            <span className="hidden md:inline-flex">
              <CtaLink href={primaryHref} size="sm">
                {primaryLabel}
              </CtaLink>
            </span>

            <a
              href={primaryHref}
              className="button-sm rounded-full border border-black bg-black px-3.5 py-2 text-white transition duration-200 hover:bg-[#1f2937] active:scale-[0.98] md:hidden"
            >
              {signedIn ? "Dashboard" : "Connect"}
            </a>

            <button
              type="button"
              className="menu-button inline-flex h-9 w-9 items-center justify-center rounded-full border border-black text-[#111827] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="flex h-4 w-4 flex-col justify-between" aria-hidden="true">
                <span className="menu-line" />
                <span className="menu-line" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        className="menu-dialog"
        onClose={() => setOpen(false)}
        aria-label="Mobile menu"
      >
        <div className="menu-panel flex h-full flex-col px-4 py-6 sm:px-6">
          <div className="flex items-center justify-between">
            <Logo href={paths.rootPath} />
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black text-[#111827]"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-12 flex flex-col border-t border-black">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="menu-link heading-4 border-b border-black py-4 text-[#111827]"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {item.label}
              </a>
            ))}
            {!signedIn ? (
              <a
                href={paths.signInPath}
                onClick={() => setOpen(false)}
                className="menu-link heading-4 py-4 text-[#4b5563]"
                style={{ animationDelay: `${navItems.length * 60}ms` }}
              >
                Sign in
              </a>
            ) : null}
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <CtaLink href={primaryHref} size="md" onClick={() => setOpen(false)} className="w-full">
              {primaryLabel}
            </CtaLink>
            <p className="mono-label text-center text-[#6b7280]">Free to use. No credit card.</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
