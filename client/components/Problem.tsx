import Container from "./Container";
import Eyebrow from "./Eyebrow";

const cards: { k: string; h: string; p: string }[] = [
  {
    k: "Scattered",
    h: "The answers are hard to reach",
    p: "Valuable information is spread across many pages — often incomplete or inconsistent — so visitors can't find what they came for.",
  },
  {
    k: "Answer-only",
    h: "Tools reply and move on",
    p: "Traditional website chatbots focus on responding. They give little visibility into the quality, completeness, or consistency of the content behind the reply.",
  },
  {
    k: "No feedback loop",
    h: "Demand goes unmeasured",
    p: "Organizations can answer thousands of questions and still never learn the real strengths and weaknesses of their own knowledge.",
  },
];

export default function Problem() {
  return (
    <section
      id="problem"
      className="relative border-y border-line2 bg-bg2 py-[104px] max-[880px]:py-[78px]"
    >
      <Container>
        <div className="mb-[54px] max-w-[680px]">
          <Eyebrow>The gap</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(32px,3.6vw,46px)] font-medium leading-[1.04] tracking-[-0.01em] text-ink">
            Chatbots answer questions. They don&apos;t tell you what&apos;s missing.
          </h2>
          <p className="mt-[18px] max-w-[600px] text-lg text-body">
            Your website holds real answers — but they&apos;re hard to find, and you
            have no view into how complete or consistent that knowledge actually is.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-[22px] max-[880px]:grid-cols-1">
          {cards.map((c) => (
            <div
              key={c.k}
              className="rounded-[14px] border border-line bg-bg px-[26px] pt-7 pb-[30px] transition duration-[250ms] hover:-translate-y-[3px] hover:border-leaf hover:shadow-[0_16px_34px_-22px_rgba(20,51,31,0.35)]"
            >
              <span className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-leafdeep">
                {c.k}
              </span>
              <h3 className="mt-4 mb-3 font-display text-[23px] font-medium text-ink">
                {c.h}
              </h3>
              <p className="text-[15.5px] leading-[1.62] text-body">{c.p}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
