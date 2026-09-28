import Image from "next/image";
import Container from "./Container";
import Eyebrow from "./Eyebrow";
import { Button, ArrowIcon } from "./Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3E9] py-[92px] max-[880px]:py-[60px]">
      {/* Technical grid */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0 opacity-[0.055]
          [background-image:linear-gradient(#111_1px,transparent_1px),linear-gradient(90deg,#111_1px,transparent_1px)]
          [background-size:32px_32px]
        "
      />

      {/* Subtle background accents */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(700px_520px_at_82%_42%,rgba(84,169,163,0.13),transparent_62%),radial-gradient(500px_400px_at_8%_5%,rgba(255,202,18,0.10),transparent_60%)]
        "
      />

      <Container
        className="
          relative grid min-h-[610px]
          grid-cols-[1.02fr_0.98fr]
          items-center gap-[70px]
          max-[880px]:min-h-0
          max-[880px]:grid-cols-1
          max-[880px]:gap-12
        "
      >
        {/* Left */}
        <div className="relative z-10 max-w-[610px]">
          <Eyebrow>Turn your knowledge into answers</Eyebrow>
      <h1
        className="
          mt-6 mb-[24px]
          font-display
          text-[clamp(28px,3.3vw,46px)]
          font-semibold
          leading-[1.04]
          tracking-[-0.035em]
          text-ink
        "
      >
        <span className="block whitespace-nowrap">
          Your website has the answers.
        </span>

        <span className="mt-1 block whitespace-nowrap text-[#54A9A3]">
          Protolithic finds them.
        </span>
      </h1>

          <p className="max-w-[550px] text-[19px] leading-[1.65] text-body">
            Turn your website, product catalog, and documentation into an
            intelligent knowledge system that helps customers find accurate
            answers and shows you what they&apos;re actually looking for.
          </p>

          <div className="mt-[36px] flex flex-wrap gap-3.5 ">
            <Button href="#connect">
              Connect your website
              <ArrowIcon />
            </Button>

            <Button href="#how" variant="ghost">
              See how it works
            </Button>
          </div>
        </div>

        {/* Right: Protolithic brand mark */}
        <div className="relative flex min-h-[520px] items-center justify-center max-[880px]:min-h-[380px]">
          
          {/* Blueprint circles */}
          <div
            aria-hidden
            className="
              absolute
              h-[460px] w-[460px]
              rounded-full
              border border-black/[0.06]
            "
          />

          <div
            aria-hidden
            className="
              absolute
              h-[340px] w-[340px]
              rounded-full
              border border-[#54A9A3]/15
            "
          />

          {/* Horizontal construction line */}
          <div
            aria-hidden
            className="
              absolute left-[5%] right-[5%] top-1/2
              border-t border-dashed border-black/[0.08]
            "
          />

          {/* Vertical construction line */}
          <div
            aria-hidden
            className="
              absolute bottom-[5%] top-[5%] left-1/2
              border-l border-dashed border-black/[0.08]
            "
          />

          {/* Main logo */}
          <div className="relative z-10 w-full max-w-[470px]">
            <Image
              src="/protolithic-logo.png"
              alt="Protolithic"
              width={700}
              height={700}
              priority
              className="h-auto w-full object-contain"
            />
          </div>    
        </div>
      </Container>
    </section>
  );
}