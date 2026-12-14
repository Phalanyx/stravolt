import { finalCta } from "../data";
import CtaLink from "./CtaLink";

export default function FinalCta({
  signedIn,
  signUpPath,
  dashboardPath,
}: {
  signedIn: boolean;
  signUpPath: string;
  dashboardPath: string;
}) {
  return (
    <section className="bg-black px-4 py-20 text-white sm:px-6 md:py-24">
      <div className="reveal mx-auto w-full max-w-6xl text-center">
        <p className="mono-label text-white/55">Ready when you are</p>
        <h2 className="section-heading mx-auto mt-4 max-w-[680px]">{finalCta.heading}</h2>
        <p className="body-3 mx-auto mt-6 max-w-[560px] text-white/65">{finalCta.body}</p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <CtaLink
            href={signedIn ? dashboardPath : signUpPath}
            variant="inverse"
            showArrow
          >
            {signedIn ? "Open dashboard" : finalCta.cta}
          </CtaLink>
          <p className="mono-label text-white/55">Free to use. No credit card.</p>
        </div>
      </div>
    </section>
  );
}
