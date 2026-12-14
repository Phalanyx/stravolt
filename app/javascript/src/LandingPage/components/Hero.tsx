import { ShieldCheck } from "@phosphor-icons/react";
import { hero } from "../data";
import CtaLink from "./CtaLink";
import LivePreview from "./LivePreview";

const cadence = [
  { label: "Gear", value: "Every 1 s" },
  { label: "Speed and location", value: "Every 5 s" },
  { label: "Battery state", value: "Every 60 s" },
];

export default function Hero({
  signedIn,
  signUpPath,
  dashboardPath,
}: {
  signedIn: boolean;
  signUpPath: string;
  dashboardPath: string;
}) {
  return (
    <section id="top" className="px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-32">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-black px-3 py-1">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-black" aria-hidden="true" />
              <span className="mono-label text-[#4b5563]">{hero.eyebrow}</span>
            </span>

            <h1 className="hero-heading mt-8 max-w-[680px] text-[#111827]">
              <span className="block">{hero.headingLines[0]}</span>{" "}
              <span className="block">{hero.headingLines[1]}</span>
            </h1>

            <p className="body-3 mt-6 max-w-[560px] text-[#4b5563]">{hero.subhead}</p>

            <div className="mt-8">
              <CtaLink href={signedIn ? dashboardPath : signUpPath} showArrow>
                {signedIn ? "Open dashboard" : hero.cta}
              </CtaLink>
              <p className="caption-2 mt-3 text-[#6b7280]">{hero.risk}</p>
            </div>

            <p className="caption-1 mt-6 inline-flex items-center gap-2 text-[#4b5563]">
              <ShieldCheck size={16} weight="regular" className="text-black" aria-hidden="true" />
              {hero.proof}
              <span className="text-[#9ca3af]" aria-hidden="true">
                /
              </span>
              OAuth 2.0
            </p>
          </div>

          <div className="reveal">
            <LivePreview />
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-black pt-6 sm:grid-cols-3 sm:gap-8 md:mt-16">
          {cadence.map((item) => (
            <div key={item.label}>
              <dt className="mono-label text-[#6b7280]">{item.label}</dt>
              <dd className="title-2 mt-2 text-[#111827] tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="caption-2 mt-4 text-[#6b7280]">
          Intervals Stravolt sets when telemetry starts.
        </p>
      </div>
    </section>
  );
}
