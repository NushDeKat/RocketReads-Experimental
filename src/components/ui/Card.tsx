import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "blue" | "green" | "yellow" | "purple";
}

const variantClasses = {
  default: "bg-surface-card",
  blue: "bg-surface-blue",
  green: "bg-surface-green",
  yellow: "bg-surface-yellow",
  purple: "bg-surface-purple",
};

export function Card({ children, className = "", variant = "default" }: CardProps) {
  return (
    <div
      className={`rounded-card p-6 shadow-sm border border-gray-100 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </div>
  );
}
