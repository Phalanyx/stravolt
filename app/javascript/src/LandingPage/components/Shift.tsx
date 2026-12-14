export default function Shift() {
  return (
    <section className="border-t border-black px-4 py-20 sm:px-6 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div className="reveal">
            <p className="mono-label text-[#111827]">The shift</p>
            <h2 className="section-heading mt-4 text-[#111827]">
              Tesla shows the trip. Stravolt keeps the record.
            </h2>
          </div>

          <div className="reveal grid gap-8 sm:grid-cols-2" style={{ transitionDelay: "80ms" }}>
            <div className="border-t border-black pt-4">
              <p className="body-3 text-[#4b5563]">
                The Tesla app is built for the moment. It shows where the car is and how much
                charge is left, then the drive moves on.
              </p>
              <p className="mono-label mt-4 text-[#6b7280]">A glance.</p>
            </div>

            <div className="border-t border-black pt-4">
              <p className="body-3 text-[#111827]">
                Stravolt turns the stream into history. Every interval adds to a trip with
                distance, duration, average speed, max speed, and battery used.
              </p>
              <p className="mono-label mt-4 text-[#111827]">A record.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
