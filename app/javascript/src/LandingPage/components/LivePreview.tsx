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
        className="rounded-[8px] border border-black bg-black p-2"
      >
        <div className="rounded-[6px] p-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="body-4">Model 3 Long Range</p>
              <p className="caption-2 mt-1 text-white/55">Preview with sample data</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-2.5 py-1">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              <span className="mono-label text-white">Live</span>
            </span>
          </div>

          <div className="mt-8">
            <div className="flex items-end gap-2">
              <span className="display-1">{speed}</span>
              <span className="title-3 pb-1 text-white/55">km/h</span>
            </div>
            <p className="mono-label mt-2 text-white/50">Vehicle speed</p>
          </div>

          <svg
            viewBox="0 0 240 48"
            className="mt-4 h-12 w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points={points}
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={lastPoint[0]}
              cy={lastPoint[1]}
              r="3"
              fill="#ffffff"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-[6px] border border-white/15 p-4">
              <div className="flex items-center gap-2 text-white/55">
                <BatteryCharging size={14} aria-hidden="true" />
                <span className="mono-label">Battery</span>
              </div>
              <p className="title-2 mt-2 tabular-nums">{battery}%</p>
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/20">
                <div className="h-1 rounded-full bg-white" style={{ width: `${battery}%` }} />
              </div>
            </div>

            <div className="rounded-[6px] border border-white/15 p-4">
              <div className="flex items-center gap-2 text-white/55">
                <RoadHorizon size={14} aria-hidden="true" />
                <span className="mono-label">Range</span>
              </div>
              <p className="title-2 mt-2 tabular-nums">{range} km</p>
            </div>

            <div className="rounded-[6px] border border-white/15 p-4">
              <div className="flex items-center gap-2 text-white/55">
                <GearSix size={14} aria-hidden="true" />
                <span className="mono-label">Gear</span>
              </div>
              <p className="title-2 mt-2">D</p>
            </div>

            <div className="rounded-[6px] border border-white/15 p-4">
              <div className="flex items-center gap-2 text-white/55">
                <MapPin size={14} aria-hidden="true" />
                <span className="mono-label">Location</span>
              </div>
              <p className="title-2 mt-2 truncate">Queen St W</p>
            </div>
          </div>

          <div className="mt-3 rounded-[6px] border border-white/15 p-4">
            <div className="flex items-center justify-between">
              <span className="mono-label text-white/55">Current trip</span>
              <span className="caption-2 text-white/55">24 min</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              <div>
                <p className="mono-label text-white/55">Distance</p>
                <p className="body-4 mt-1.5 tabular-nums">18.4 km</p>
              </div>
              <div>
                <p className="mono-label text-white/55">Battery</p>
                <p className="body-4 mt-1.5 tabular-nums">8%</p>
              </div>
              <div>
                <p className="mono-label text-white/55">Average</p>
                <p className="body-4 mt-1.5 tabular-nums">46 km/h</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="caption-2 mt-3 text-[#6b7280]">
        Preview with sample data from a Model 3 Long Range.
      </figcaption>
    </figure>
  );
}
