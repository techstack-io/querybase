import Container from "./Container";
import Eyebrow from "./Eyebrow";

const steps: [string, string][] = [
  ["Connect", "Point Querybase at your website. It reads the content you already publish."],
  ["Visitors ask", "People ask questions in their own words, the way they'd ask a person."],
  ["Answer from content", "Querybase responds using your website's own material — no invented answers."],
  ["Log the signal", "Every question is recorded, becoming a data point about what people want to know."],
  ["Find demand patterns", "Questions cluster into themes, showing which topics people care about most."],
  ["Surface the gaps", "Querybase highlights the questions your content can't answer well — the demand you're missing."],
  ["Recommend improvements", "It points to the specific content changes that would close each gap."],
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-[104px] max-[880px]:py-[78px]">
      <Container>
        <div className="mb-[54px] max-w-[680px]">
          <Eyebrow>How Querybase works</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(32px,3.6vw,46px)] font-medium leading-[1.04] tracking-[-0.01em] text-ink">
            From a single question to a map of what to write next.
          </h2>
          <p className="mt-[18px] max-w-[600px] text-lg text-body">
            Seven steps turn everyday visitor questions into a clear, traceable
            picture of your knowledge.
          </p>
        </div>

        <div className="relative mt-2">
          <div
            aria-hidden
            className="absolute left-[31px] top-[18px] bottom-[18px] w-0.5 bg-gradient-to-b from-line to-[rgba(119,189,32,0.12)] max-[520px]:left-[25px]"
          />
          {steps.map(([heading, copy], i) => {
            const last = i === steps.length - 1;
            return (
              <div
                key={i}
                className="relative grid grid-cols-[64px_1fr] items-start gap-[26px] py-[22px] max-[520px]:grid-cols-[52px_1fr] max-[520px]:gap-[18px]"
              >
                <div
                  className={`relative z-[2] flex h-16 w-16 items-center justify-center rounded-full border font-mono text-[15px] font-medium max-[520px]:h-[52px] max-[520px]:w-[52px] max-[520px]:text-[13px] ${
                    last
                      ? "border-lime bg-lime text-forest"
                      : "border-line bg-bg2 text-leafdeep"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="pt-[9px]">
                  <h3 className="mb-[7px] font-display text-2xl font-medium text-ink">
                    {heading}
                  </h3>
                  <p className="max-w-[560px] text-base text-body">{copy}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
