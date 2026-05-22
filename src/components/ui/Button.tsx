import { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "success" | "secondary";
  size?: "default" | "large";
}

const variantClasses = {
  primary: "bg-rocket-blue text-white shadow-md hover:brightness-110 active:translate-y-0.5",
  success: "bg-rocket-green text-white shadow-md hover:brightness-110 active:translate-y-0.5",
  secondary: "bg-white text-rocket-navy border-2 border-gray-200 hover:border-rocket-blue",
};

const sizeClasses = {
  default: "min-h-[48px] px-6 text-base",
  large: "min-h-[56px] px-8 text-lg",
};

export function Button({
  children,
  variant = "primary",
  size = "default",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`rounded-button font-bold transition-all duration-150 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
