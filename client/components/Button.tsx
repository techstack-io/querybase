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
      ? "border-transparent bg-[#023C49] font-semibold text-white hover:-translate-y-0.5 hover:bg-[#438F8A] hover:shadow-[0_12px_28px_rgba(84,169,163,0.28)]"
      : "border-[#54A9A3]/40 bg-transparent font-medium text-ink hover:border-[#54A9A3] hover:bg-[#54A9A3]/10";
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
