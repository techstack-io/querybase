import Container from "./Container";
import Eyebrow from "./Eyebrow";

export default function Vision() {
  return (
    <section
      id="vision"
      className="bg-forest py-[120px] text-center max-[880px]:py-[90px]"
    >
      <Container>
        <Eyebrow tone="lime">The vision</Eyebrow>
        <h2 className="mx-auto mt-[26px] max-w-[980px] font-display text-[clamp(30px,4.4vw,56px)] font-normal leading-[1.12] text-[#f1f6ef]">
          Every customer question becomes a signal that helps you{" "}
          <em className="italic text-ondark">measure, understand, and improve</em>{" "}
          your knowledge.
        </h2>
      </Container>
    </section>
  );
}
