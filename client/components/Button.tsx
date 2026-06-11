import Link from "next/link";
import type { ReactNode } from "react";

export function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      className="h-4 w-4"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const base =
    "inline-flex items-center gap-2.5 rounded-[9px] border px-6 py-3.5 font-sans text-base transition-[transform,box-shadow,background-color,border-color] duration-200";
  const styles =
    variant === "primary"
      ? "border-transparent bg-lime font-semibold text-forest hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(119,189,32,0.34)]"
      : "border-line bg-transparent font-medium text-ink hover:border-leaf hover:bg-[rgba(57,166,80,0.07)]";
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
