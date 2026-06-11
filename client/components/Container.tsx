import type { ReactNode } from "react";

type ContainerProps = { children: ReactNode; className?: string };

export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1180px] px-8 max-[880px]:px-[22px] ${className}`}
    >
      {children}
    </div>
  );
}
