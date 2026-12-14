import type { LandingProps } from "../data";
import { footerTagline } from "../data";
import Logo from "./Logo";

const anchorLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#connection", label: "Connection" },
  { href: "#questions", label: "Questions" },
];

export default function Footer({
  signedIn,
  paths,
  year,
}: {
  signedIn: boolean;
  paths: Pick<LandingProps, "rootPath" | "signUpPath" | "signInPath" | "dashboardPath" | "privacyPath" | "termsPath">;
  year: number;
}) {
  return (
    <footer className="border-t border-white/20 bg-black px-4 py-12 text-white sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo href={paths.rootPath} inverse />
            <p className="body-5 mt-4 max-w-xs text-white/55">{footerTagline}</p>
          </div>

          <nav aria-label="Product">
            <p className="mono-label text-white/55">Product</p>
            <ul className="mt-4 grid gap-3">
              {anchorLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="caption-2 text-white/70 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <p className="mono-label text-white/55">Account</p>
            <ul className="mt-4 grid gap-3">
              <li>
                <a
                  href={signedIn ? paths.dashboardPath : paths.signUpPath}
                  className="caption-2 text-white/70 transition-colors duration-200 hover:text-white"
                >
                  {signedIn ? "Dashboard" : "Connect a Tesla"}
                </a>
              </li>
              {!signedIn ? (
                <li>
                  <a
                    href={paths.signInPath}
                    className="caption-2 text-white/70 transition-colors duration-200 hover:text-white"
                  >
                    Sign in
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <p className="mono-label text-white/55">Legal</p>
            <ul className="mt-4 grid gap-3">
              <li>
                <a
                  href={paths.privacyPath}
                  className="caption-2 text-white/70 transition-colors duration-200 hover:text-white"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href={paths.termsPath}
                  className="caption-2 text-white/70 transition-colors duration-200 hover:text-white"
                >
                  Terms
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/20 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="mono-label text-white/55">© {year} Stravolt</p>
          <p className="mono-label text-white/55">
            Not affiliated with Tesla, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
