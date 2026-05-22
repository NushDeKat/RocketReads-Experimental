import { Rocket } from "lucide-react";
interface RocketFuelMeterProps {
  /** Fuel level 0–100 */
  value: number;
  /** Show numeric value */
  showValue?: boolean;
  /** Show the rocket emoji at the fill edge */
  showRocket?: boolean;
  className?: string;
}

/**
 * RocketFuelMeter — animated fuel bar for the learner app.
 * Styled with a gradient from yellow → green and a rocket emoji indicator.
 */
export function RocketFuelMeter({
  value,
  showValue = true,
  showRocket = true,
  className = "",
}: RocketFuelMeterProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={["w-full", className].filter(Boolean).join(" ")}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-bold text-white/60 uppercase tracking-wide">
          Rocket Fuel
        </span>
        {showValue && (
          <span className="text-xs font-bold text-[#FFC800]">{clamped}%</span>
        )}
      </div>

      <div
        className="relative w-full h-4 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.10)" }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Rocket fuel: ${clamped}%`}
      >
        <div
          className="h-full rounded-full transition-all duration-700 ease-out relative"
          style={{
            width: `${clamped}%`,
            background: "linear-gradient(90deg, #FFC800, #58CC02)",
          }}
        >
          {showRocket && clamped > 5 && (
            <span
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-sm leading-none"
              aria-hidden="true"
            >
              <Rocket size={16} strokeWidth={2} className="text-white" aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
