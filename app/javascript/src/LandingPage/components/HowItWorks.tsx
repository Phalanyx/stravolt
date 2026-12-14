import { steps } from "../data";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 py-20 sm:px-6 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="reveal grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="mono-label text-[#6b7280]">How it works</p>
            <h2 className="section-heading mt-4 text-[#111827]">
              Connected in three steps. Recording from the first drive.
            </h2>
          </div>
          <p className="body-3 max-w-[560px] text-[#4b5563] md:justify-self-end">
            No hardware. No install in the car. The connection runs through Tesla.
          </p>
        </div>

        <div className="mt-12 grid gap-8 border-t border-black pt-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="reveal"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <span className="mono-label text-[#6b7280]">{step.number}</span>
              <h3 className="title-1 mt-4 text-[#111827]">{step.title}</h3>
              <p className="body-3 mt-2 text-[#4b5563]">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
