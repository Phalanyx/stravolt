import { Car, Key, LockSimple } from "@phosphor-icons/react";
import { trustPoints } from "../data";

const connection = [
  {
    icon: Car,
    label: "Sign in",
    body: "Handled on Tesla's page, not ours.",
  },
  {
    icon: Key,
    label: "Access",
    body: "A scoped token, encrypted at rest.",
  },
  {
    icon: LockSimple,
    label: "Control",
    body: "Disconnect from Settings in one step.",
  },
];

export default function Trust() {
  return (
    <section id="connection" className="bg-[#131209] px-4 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="reveal">
            <p className="caption-3 uppercase tracking-[0.16em] text-[#c9f24d]">The connection</p>
            <h2 className="section-heading mt-4">
              An official connection, with a switch you control.
            </h2>
            <p className="body-3 mt-6 max-w-[680px] text-[#9b9b9b]">
              Stravolt uses Tesla's Fleet API with OAuth 2.0. Access tokens are encrypted at rest,
              and you can remove the connection from Settings at any time.
            </p>

            <ul className="mt-8 space-y-4">
              {trustPoints.map((point) => {
                const Icon = point.icon;

                return (
                  <li key={point.label} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1f1f1f] text-[#c9f24d]">
                      <Icon size={16} weight="regular" aria-hidden="true" />
                    </span>
                    <span className="body-5 text-white">{point.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="reveal rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <p className="title-2 text-white">Inside the connection.</p>
            <p className="caption-2 mt-1 text-[#9b9b9b]">
              What Stravolt can and cannot touch.
            </p>

            <ul className="mt-6 space-y-4">
              {connection.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label} className="flex gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1f1f1f] text-[#c9f24d]">
                      <Icon size={16} weight="regular" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="body-4 text-white">{item.label}</p>
                      <p className="caption-2 mt-1 text-[#9b9b9b]">{item.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="caption-4 mt-6 text-[#c9f24d]">No password. No hardware.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
