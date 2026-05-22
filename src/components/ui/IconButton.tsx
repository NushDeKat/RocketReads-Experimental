import { ButtonHTMLAttributes, ReactNode } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** The icon / emoji to display */
  icon: ReactNode;
  /** Optional accessible label (shown as aria-label) */
  label: string;
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "filled" | "outline";
}

const sizeStyles: Record<string, string> = {
  sm: "w-8 h-8 text-sm",
  md: "w-11 h-11 text-base",
  lg: "w-14 h-14 text-xl",
};

const variantStyles: Record<string, string> = {
  ghost:   "bg-transparent hover:bg-white/10",
  filled:  "bg-white/10 hover:bg-white/20",
  outline: "border border-white/20 hover:border-white/40 hover:bg-white/10",
};

export function IconButton({
  icon,
  label,
  size = "md",
  variant = "ghost",
  className = "",
  disabled,
  ...props
}: IconButtonProps) {
  return (
    <button
      aria-label={label}
      disabled={disabled}
      className={[
        "rounded-xl flex items-center justify-center transition-all duration-150",
        "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-rocket-blue",
        sizeStyles[size],
        variantStyles[variant],
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {icon}
    </button>
  );
}
