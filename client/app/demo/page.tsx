import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import QuerybaseDemo from "@/components/QuerybaseDemo";

export const metadata = {
  title: "Live demo — Querybase",
  description: "Watch Querybase answer visitors and turn every exchange into traceable data.",
};

export default function DemoPage() {
  return (
    <>
      <Navbar />
      <main id="top">
        {/* intro — match this to your site's section rhythm */}
        <section className="mx-auto max-w-[1180px] px-6 pt-20 pb-8">
          <div className="flex items-center gap-3.5 mb-5">
            <span className="w-[26px] h-0.5 bg-[#46a049]" />
            <span className="font-mono text-[13px] tracking-[0.13em] text-[#46a049]">SEE IT LIVE</span>
          </div>
          <h1 className="font-serif text-[clamp(36px,5vw,58px)] leading-[1.04] tracking-[-0.015em] max-w-[760px]">
            Watch it work on a <span className="italic text-[#34a23a]">real</span> site.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#3a463d] max-w-[560px]">
            Type a question into the assistant. Toggle <span className="text-[#5aa82e] font-medium">Inspector</span>{" "}
            to watch each message flow through the ingestion pipeline and land in the ledger — and
            flip <span className="font-medium">Flaky network</span> to see nothing get dropped.
          </p>
        </section>

        {/* the demo */}
        <section className="mx-auto max-w-[1180px] px-6 pb-24">
          <QuerybaseDemo />
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
