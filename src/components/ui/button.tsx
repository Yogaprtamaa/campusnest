import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant =
  | "primary"
  | "secondary"
  | "light"
  | "ghost"
  | "outline-light"
  | "destructive";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-pill font-semibold whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-action text-white hover:bg-action-hover",
  secondary:
    "border-2 border-brand-700 bg-transparent text-brand-700 hover:bg-brand-100",
  light: "bg-surface text-brand-900 hover:bg-cream-100",
  ghost: "text-brand-700 hover:underline",
  "outline-light":
    "border-2 border-cream-50/70 text-cream-50 hover:bg-cream-50 hover:text-brand-900",
  destructive: "bg-ink-700 text-white hover:bg-ink-500",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-base",
  sm: "h-11 px-5 text-sm",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
