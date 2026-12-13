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
    <section className="px-4 pb-20 pt-4 md:pb-24 md:pt-8">
      <div className="reveal mx-auto w-full max-w-6xl rounded-3xl border border-[#272727] bg-[#181818] px-6 py-16 text-center md:px-12 md:py-24">
        <p className="caption-3 uppercase tracking-[0.16em] text-[#c9f24d]">Ready when you are</p>
        <h2 className="section-heading mx-auto mt-4 max-w-[680px]">
          {finalCta.heading}
        </h2>
        <p className="body-3 mx-auto mt-6 max-w-[680px] text-[#9b9b9b]">{finalCta.body}</p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <CtaLink href={signedIn ? dashboardPath : signUpPath} showArrow>
            {signedIn ? "Open dashboard" : finalCta.cta}
          </CtaLink>
          <p className="caption-5 text-[#6f6f6f]">
            Free to use. No credit card.
          </p>
        </div>
      </div>
    </section>
  );
}
