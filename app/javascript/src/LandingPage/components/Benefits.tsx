import { benefits } from "../data";

export default function Benefits() {
  return (
    <section className="px-4 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="reveal grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="caption-3 uppercase tracking-[0.16em] text-[#9b9b9b]">What changes</p>
            <h2 className="section-heading mt-4">The car sends it. Stravolt keeps it.</h2>
          </div>
          <p className="body-3 max-w-[680px] text-[#9b9b9b] md:justify-self-end">
            The point is not more widgets. It is fewer things to remember after a drive.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="reveal rounded-2xl border border-[#272727] bg-[#181818] p-6"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1f1f1f] text-[#c9f24d]">
                  <Icon size={20} weight="regular" aria-hidden="true" />
                </span>
                <h3 className="title-1 mt-6 text-white">{benefit.title}</h3>
                <p className="body-3 mt-2 text-[#9b9b9b]">{benefit.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
