import { ButtonHTMLAttributes, ReactNode } from "react";

interface SuccessButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
}

const sizeStyles: Record<string, string> = {
  sm:  "min-h-[36px] px-4 py-2 text-sm",
  md:  "min-h-[48px] px-6 py-3 text-base",
  lg:  "min-h-[56px] px-8 py-4 text-lg",
  xl:  "min-h-[64px] px-10 py-5 text-xl",
};

export function SuccessButton({
  children,
  size = "lg",
  fullWidth = false,
  className = "",
  disabled,
  ...props
}: SuccessButtonProps) {
  return (
    <button
      disabled={disabled}
      className={[
        "rounded-2xl font-bold text-white transition-all duration-150",
        "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-rocket-green",
        "active:translate-y-[3px]",
        sizeStyles[size],
        fullWidth ? "w-full" : "",
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "hover:brightness-110",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        disabled
          ? { background: "#58CC02", boxShadow: "none" }
          : { background: "#58CC02", boxShadow: "0 5px 0 #3d8f00" }
      }
      {...props}
    >
      {children}
    </button>
  );
}
