import { useEffect, useRef, useState } from "react";
import {
  BatteryCharging,
  GearSix,
  MapPin,
  RoadHorizon,
} from "@phosphor-icons/react";
import { useReducedMotion } from "../hooks";

const initialHistory = [62, 64, 63, 66, 65, 67, 66, 68, 67, 69, 68, 68];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function sparklinePoints(history: number[]) {
  const min = 55;
  const max = 80;
  const width = 240;
  const height = 48;

  return history
    .map((value, index) => {
      const x = (index / (history.length - 1)) * width;
      const y = height - ((value - min) / (max - min)) * height;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export default function LivePreview() {
  const reducedMotion = useReducedMotion();
  const [speed, setSpeed] = useState(68);
  const [battery, setBattery] = useState(74);
  const [history, setHistory] = useState(initialHistory);
  const [tick, setTick] = useState(0);
  const speedRef = useRef(68);

  useEffect(() => {
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      const delta = [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)] ?? 0;
      const next = clamp(speedRef.current + delta, 61, 74);

      speedRef.current = next;
      setSpeed(next);
      setHistory((current) => [...current.slice(1), next]);
      setTick((current) => current + 1);
    }, 1800);

    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    if (tick > 0 && tick % 10 === 0) {
      setBattery((current) => Math.max(70, current - 1));
    }
  }, [tick]);

  const range = Math.round(battery * 4.22);
  const points = sparklinePoints(history);
  const lastPoint = points.split(" ").slice(-1)[0]?.split(",") ?? ["240", "28"];

  return (
    <figure className="m-0">
      <div
        role="img"
        aria-label="Stravolt dashboard preview showing 68 kilometers per hour, 74 percent battery, gear D, and a current trip of 18.4 kilometers."
        className="rounded-2xl border border-[#272727] bg-[#131209] p-2"
      >
        <div className="rounded-lg bg-[#181818] p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="body-4 text-white">Model 3 Long Range</p>
              <p className="caption-5 mt-1 text-[#6f6f6f]">Preview with sample data</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#313131] bg-[#1f1f1f] px-2 py-1">
              <span className="live-dot h-1 w-1 rounded-full bg-[#c9f24d]" aria-hidden="true" />
              <span className="caption-4 text-[#c9f24d]">Live</span>
            </span>
          </div>

          <div className="mt-6">
            <div className="flex items-end gap-2">
              <span className="display-1 text-white">{speed}</span>
              <span className="title-3 pb-1 text-[#9b9b9b]">km/h</span>
            </div>
            <p className="caption-5 mt-1 text-[#6f6f6f]">Vehicle speed</p>
          </div>

          <svg
            viewBox="0 0 240 48"
            className="mt-3 h-12 w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points={points}
              fill="none"
              stroke="#c9f24d"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={lastPoint[0]}
              cy={lastPoint[1]}
              r="3"
              fill="#c9f24d"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-[#1f1f1f] p-4">
              <div className="flex items-center gap-2 text-[#9b9b9b]">
                <BatteryCharging size={14} aria-hidden="true" />
                <span className="caption-5">Battery</span>
              </div>
              <p className="title-2 mt-2 text-white tabular-nums">{battery}%</p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#313131]">
                <div
                  className="h-1 rounded-full bg-[#c9f24d]"
                  style={{ width: `${battery}%` }}
                />
              </div>
            </div>

            <div className="rounded-lg bg-[#1f1f1f] p-4">
              <div className="flex items-center gap-2 text-[#9b9b9b]">
                <RoadHorizon size={14} aria-hidden="true" />
                <span className="caption-5">Range</span>
              </div>
              <p className="title-2 mt-2 text-white tabular-nums">{range} km</p>
            </div>

            <div className="rounded-lg bg-[#1f1f1f] p-4">
              <div className="flex items-center gap-2 text-[#9b9b9b]">
                <GearSix size={14} aria-hidden="true" />
                <span className="caption-5">Gear</span>
              </div>
              <p className="title-2 mt-2 text-white">D</p>
            </div>

            <div className="rounded-lg bg-[#1f1f1f] p-4">
              <div className="flex items-center gap-2 text-[#9b9b9b]">
                <MapPin size={14} aria-hidden="true" />
                <span className="caption-5">Location</span>
              </div>
              <p className="title-2 mt-2 truncate text-white">Queen St W</p>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-[#1f1f1f] p-4">
            <div className="flex items-center justify-between">
              <span className="caption-4 text-[#9b9b9b]">Current trip</span>
              <span className="caption-4 text-[#6f6f6f]">24 min</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-4">
              <div>
                <p className="caption-5 text-[#6f6f6f]">Distance</p>
                <p className="body-4 mt-1 text-white tabular-nums">18.4 km</p>
              </div>
              <div>
                <p className="caption-5 text-[#6f6f6f]">Battery</p>
                <p className="body-4 mt-1 text-white tabular-nums">8%</p>
              </div>
              <div>
                <p className="caption-5 text-[#6f6f6f]">Average</p>
                <p className="body-4 mt-1 text-white tabular-nums">46 km/h</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="caption-5 mt-3 text-[#6f6f6f]">
        Preview with sample data from a Model 3 Long Range.
      </figcaption>
    </figure>
  );
}
