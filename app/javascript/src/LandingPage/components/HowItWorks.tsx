import { steps } from "../data";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="reveal grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="caption-3 uppercase tracking-[0.16em] text-[#9b9b9b]">How it works</p>
            <h2 className="section-heading mt-4">
              Connected in three steps. Recording from the first drive.
            </h2>
          </div>
          <p className="body-3 max-w-[680px] text-[#9b9b9b] md:justify-self-end">
            No hardware. No install in the car. The connection runs through Tesla.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="reveal"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#c9f24d]" aria-hidden="true" />
                <span className="caption-3 tracking-[0.12em] text-[#c9f24d]">{step.number}</span>
              </div>
              <h3 className="title-1 mt-4 text-white">{step.title}</h3>
              <p className="body-3 mt-2 text-[#9b9b9b]">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
