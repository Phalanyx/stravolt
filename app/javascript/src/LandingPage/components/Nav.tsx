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
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav
          aria-label="Primary"
          className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border border-[#272727] bg-black/60 px-4 py-3 backdrop-blur-xl md:w-fit md:gap-8"
        >
          <Logo href={paths.rootPath} />

          <ul className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`title-4 inline-flex items-center gap-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white ${
                      isActive ? "text-white" : "text-[#9b9b9b]"
                    }`}
                  >
                    {isActive ? (
                      <span className="h-1 w-1 rounded-full bg-[#c9f24d]" aria-hidden="true" />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {!signedIn ? (
              <a
                href={paths.signInPath}
                className="title-4 hidden text-[#9b9b9b] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white md:inline-flex"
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
              className="button-sm rounded-lg bg-[#c9f24d] px-3 py-2 text-black transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-105 active:scale-[0.98] md:hidden"
            >
              {signedIn ? "Dashboard" : "Connect"}
            </a>

            <button
              type="button"
              className="menu-button inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#313131] text-white md:hidden"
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
        <div className="menu-panel flex h-full flex-col px-4 py-6">
          <div className="flex items-center justify-between">
            <Logo href={paths.rootPath} />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#313131] text-white"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-12 flex flex-col gap-8">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="menu-link heading-4 text-white"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {item.label}
              </a>
            ))}
            {!signedIn ? (
              <a
                href={paths.signInPath}
                onClick={() => setOpen(false)}
                className="menu-link title-1 text-[#9b9b9b]"
                style={{ animationDelay: `${navItems.length * 60}ms` }}
              >
                Sign in
              </a>
            ) : null}
          </nav>

          <div className="mt-auto flex flex-col gap-2">
            <CtaLink href={primaryHref} size="md" onClick={() => setOpen(false)} className="w-full">
              {primaryLabel}
            </CtaLink>
            <p className="caption-5 text-center text-[#6f6f6f]">
              Free to use. No credit card.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
