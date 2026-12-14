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
    <section id="connection" className="border-t border-black px-4 py-20 sm:px-6 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="reveal">
            <p className="mono-label text-[#6b7280]">The connection</p>
            <h2 className="section-heading mt-4 text-[#111827]">
              An official connection, with a switch you control.
            </h2>
            <p className="body-3 mt-6 max-w-[560px] text-[#4b5563]">
              Stravolt uses Tesla's Fleet API with OAuth 2.0. Access tokens are encrypted at rest,
              and you can remove the connection from Settings at any time.
            </p>

            <ul className="mt-8 border-t border-black">
              {trustPoints.map((point) => {
                const Icon = point.icon;

                return (
                  <li
                    key={point.label}
                    className="flex items-center gap-3 border-b border-black py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black text-[#111827]">
                      <Icon size={16} weight="regular" aria-hidden="true" />
                    </span>
                    <span className="body-5 text-[#111827]">{point.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="reveal canvas-card-inverse p-6 sm:p-8">
            <p className="title-2">Inside the connection.</p>
            <p className="caption-2 mt-1 text-white/55">
              What Stravolt can and cannot touch.
            </p>

            <ul className="mt-6 border-t border-white/20">
              {connection.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label} className="flex gap-3 border-b border-white/20 py-4">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 text-white">
                      <Icon size={16} weight="regular" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="body-4 text-white">{item.label}</p>
                      <p className="caption-2 mt-1 text-white/55">{item.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mono-label mt-6 text-white/70">No password. No hardware.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
