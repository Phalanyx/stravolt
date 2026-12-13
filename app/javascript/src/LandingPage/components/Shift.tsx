export default function Shift() {
  return (
    <section className="bg-[#131209] px-4 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div className="reveal">
            <p className="caption-3 uppercase tracking-[0.16em] text-[#c9f24d]">The shift</p>
            <h2 className="section-heading mt-4">
              Tesla shows the trip. Stravolt keeps the record.
            </h2>
          </div>

          <div className="reveal grid gap-8 sm:grid-cols-2" style={{ transitionDelay: "80ms" }}>
            <div>
              <p className="body-3 text-[#9b9b9b]">
                The Tesla app is built for the moment. It shows where the car is and how much
                charge is left, then the drive moves on.
              </p>
              <p className="caption-5 mt-4 text-[#6f6f6f]">A glance.</p>
            </div>

            <div>
              <p className="body-3 text-[#e5e5e5]">
                Stravolt turns the stream into history. Every interval adds to a trip with
                distance, duration, average speed, max speed, and battery used.
              </p>
              <p className="caption-5 mt-4 text-[#c9f24d]">A record.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
