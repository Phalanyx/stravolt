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
    <footer className="border-t border-[#272727] bg-[#131209] px-4 py-12">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo href={paths.rootPath} />
            <p className="body-5 mt-4 max-w-xs text-[#9b9b9b]">{footerTagline}</p>
          </div>

          <nav aria-label="Product">
            <p className="title-4 text-white">Product</p>
            <ul className="mt-4 grid gap-3">
              {anchorLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="caption-2 text-[#9b9b9b] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <p className="title-4 text-white">Account</p>
            <ul className="mt-4 grid gap-3">
              <li>
                <a
                  href={signedIn ? paths.dashboardPath : paths.signUpPath}
                  className="caption-2 text-[#9b9b9b] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white"
                >
                  {signedIn ? "Dashboard" : "Connect a Tesla"}
                </a>
              </li>
              {!signedIn ? (
                <li>
                  <a
                    href={paths.signInPath}
                    className="caption-2 text-[#9b9b9b] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white"
                  >
                    Sign in
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <p className="title-4 text-white">Legal</p>
            <ul className="mt-4 grid gap-3">
              <li>
                <a
                  href={paths.privacyPath}
                  className="caption-2 text-[#9b9b9b] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href={paths.termsPath}
                  className="caption-2 text-[#9b9b9b] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white"
                >
                  Terms
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#272727] pt-6 md:flex-row md:items-center md:justify-between">
          <p className="caption-5 text-[#6f6f6f]">© {year} Stravolt. All rights reserved.</p>
          <p className="caption-5 text-[#6f6f6f]">
            Stravolt is not affiliated with Tesla, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
