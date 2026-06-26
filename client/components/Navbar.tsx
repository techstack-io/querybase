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
      <div className="mx-auto flex h-[112px] max-w-[1180px] items-center justify-between px-8 max-[880px]:px-[22px]">
        <Link href="#top" className="flex items-center" aria-label="Querybase home">
          <Image
            src="/querybasehorizontallogo@72x.svg"
            alt="Querybase — A Traceable Knowledge System"
            width={113}
            height={88}
            priority
            className="h-14 w-auto"
          />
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
          className="rounded-lg bg-lime px-[18px] py-2.5 font-sans text-[14.5px] font-semibold text-forest transition hover:-translate-y-px hover:shadow-[0_8px_20px_rgba(119,189,32,0.32)]"
        >
          Connect your website
        </Link>
      </div>
    </header>
  );
}
