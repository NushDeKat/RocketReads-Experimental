import { ButtonHTMLAttributes, ReactNode } from "react";

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
  /** Dark mode = lighter border and text for use on dark backgrounds */
  dark?: boolean;
}

const sizeStyles: Record<string, string> = {
  sm:  "min-h-[36px] px-4 py-2 text-sm",
  md:  "min-h-[48px] px-6 py-3 text-base",
  lg:  "min-h-[56px] px-8 py-4 text-lg",
  xl:  "min-h-[64px] px-10 py-5 text-xl",
};

export function SecondaryButton({
  children,
  size = "lg",
  fullWidth = false,
  dark = false,
  className = "",
  disabled,
  ...props
}: SecondaryButtonProps) {
  return (
    <button
      disabled={disabled}
      className={[
        "rounded-2xl font-bold transition-all duration-150 border-2",
        "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-rocket-blue",
        sizeStyles[size],
        fullWidth ? "w-full" : "",
        dark
          ? "border-white/30 text-white hover:border-white/60 hover:bg-white/10"
          : "border-[#E5E5E5] text-rocket-navy bg-white hover:border-rocket-blue",
        disabled ? "opacity-50 cursor-not-allowed" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
