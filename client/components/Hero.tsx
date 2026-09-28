import Container from "./Container";
import Eyebrow from "./Eyebrow";
import { Button, ArrowIcon } from "./Button";
import DemandField from "./DemandField";
import Container from "./Container";
import Eyebrow from "./Eyebrow";
import { Button, ArrowIcon } from "./Button";
import DemandField from "./DemandField";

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

      {/* Subtle brand glows */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(700px_520px_at_82%_42%,rgba(84,169,163,0.16),transparent_62%),radial-gradient(500px_400px_at_8%_5%,rgba(255,202,18,0.12),transparent_60%)]
        "
      />

      <Container
        className="
          relative grid grid-cols-[1.02fr_0.98fr]
          items-center gap-[64px]
          max-[880px]:grid-cols-1
          max-[880px]:gap-12
        "
      >
        {/* Copy */}
        <div className="max-w-[610px]">
          <Eyebrow>Turn your knowledge into answers</Eyebrow>

          <h1
            className="
              mt-6 mb-[24px]
              font-display
              text-[clamp(46px,5.4vw,76px)]
              font-semibold
              leading-[1.01]
              tracking-[-0.035em]
              text-ink
            "
          >
            Your website already has the answers.
            <span className="mt-1 block text-[#54A9A3]">
              Protolithic finds them.
            </span>
          </h1>

          <p className="max-w-[550px] text-[19px] leading-[1.65] text-body">
            Turn your website, product catalog, and documentation into an
            intelligent knowledge system that helps customers find accurate
            answers and shows you what they&apos;re actually looking for.
          </p>

          <div className="mt-[36px] flex flex-wrap gap-3.5">
            <Button href="#connect">
              Connect your website <ArrowIcon />
            </Button>

            <Button href="#how" variant="ghost">
              See how it works
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-body/70">
            <span>No site migration</span>
            <span>No search replacement</span>
            <span>Grounded in your content</span>
          </div>
        </div>

        {/* Product demonstration */}
        <DemandField />
      </Container>
    </section>
  );
}
export default function Hero() {
  return (
    <section className="relative overflow-hidden py-[84px] max-[880px]:py-[56px] max-[880px]:pb-[70px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(680px_520px_at_80%_40%,rgba(57,166,80,0.10),transparent_62%),radial-gradient(520px_420px_at_6%_4%,rgba(119,189,32,0.07),transparent_60%)]"
      />
      <Container className="relative grid grid-cols-[1.02fr_0.98fr] items-center gap-[54px] max-[880px]:grid-cols-1 max-[880px]:gap-10">
        <div className="max-w-[560px]">
          <Eyebrow>A Traceable Knowledge System</Eyebrow>
          <h1 className="mt-6 mb-[22px] font-display text-[clamp(44px,5.4vw,72px)] font-medium leading-[1.04] tracking-[-0.01em] text-ink">
            Every question your visitors ask is a{" "}
            <em className="italic text-leaf">signal</em>.
          </h1>
          <p className="max-w-[500px] text-[19px] text-body">
            Querybase answers visitors from your website&apos;s own content — then
            shows you what people are trying to learn, and where your content meets
            that demand or falls short.
          </p>
          <div className="mt-[34px] flex flex-wrap gap-3.5">
            <Button href="#connect">
              Connect your website <ArrowIcon />
            </Button>
            <Button href="#how" variant="ghost">
              See how it works
            </Button>
          </div>
        </div>

        <DemandField />
      </Container>
    </section>
  );
}
