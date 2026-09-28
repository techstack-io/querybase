import Image from "next/image";
import Link from "next/link";

const links: [string, string][] = [
  ["The gap", "#problem"],
  ["How it works", "#how"],
  ["Vision", "#vision"],
  ["Live demo", "/demo"],
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line2 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-[96px] max-w-[1180px] items-center justify-between px-8 max-[880px]:px-[22px]">
        
    <Link
      href="#top"
      className="font-display text-[35px] font-semibold tracking-[-0.025em] text-ink"
      aria-label="Protolithic home"
    >
      Protolithic
    </Link>

        <nav
          className="flex items-center gap-[34px] max-[880px]:hidden"
          aria-label="Primary"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="text-[14.5px] text-muted transition-colors hover:text-ink"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="#connect"
          className="
            rounded-lg
            bg-[#54A9A3]
            px-[18px]
            py-2.5
            font-sans
            text-[14.5px]
            font-semibold
            text-white
            transition
            hover:-translate-y-px
            hover:bg-[#438F8A]
            hover:shadow-[0_8px_20px_rgba(84,169,163,0.28)]
          "
        >
          Connect your website
        </Link>
      </div>
    </header>
  );
}