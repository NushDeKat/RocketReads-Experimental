interface ProgressBarProps {
  value: number;
  max?: number;
  color?: "blue" | "green" | "yellow" | "purple";
  className?: string;
  label?: string;
}

const colorClasses = {
  blue: "bg-rocket-blue",
  green: "bg-rocket-green",
  yellow: "bg-rocket-yellow",
  purple: "bg-rocket-purple",
};

export function ProgressBar({
  value,
  max = 100,
  color = "green",
  className = "",
  label,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={className}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-semibold text-rocket-navy/70">{label}</span>
          <span className="text-sm font-bold text-rocket-navy">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorClasses[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
