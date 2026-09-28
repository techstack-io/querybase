const products = [
  {
    name: "Industrial Cat6A Cable",
    description: "Continuous-flex industrial Ethernet",
    tags: ["Cat6A", "Outdoor", "High Flex"],
  },
  {
    name: "Shielded Cat6A Cable",
    description: "Harsh-environment Ethernet",
    tags: ["Cat6A", "Shielded", "Industrial"],
  },
];

const sources = [
  {
    title: "Industrial Ethernet Guide",
    type: "Technical guide",
  },
  {
    title: "Cat6A Product Specifications",
    type: "Product data",
  },
  {
    title: "Continuous Flex Applications",
    type: "Application guide",
  },
];

export default function DemandField() {
  return (
    <div className="relative">
      {/* Decorative blueprint lines */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute
          -inset-12 -z-10
          rounded-full
          border border-[#54A9A3]/10
        "
      />

      <div
        aria-hidden
        className="
          pointer-events-none absolute
          -right-10 -top-10 -z-10
          h-52 w-52
          rounded-full
          bg-[#FFCA12]/20
          blur-3xl
        "
      />

      {/* App window */}
      <div
        className="
          overflow-hidden rounded-[22px]
          border border-black/10
          bg-white
          shadow-[0_30px_80px_rgba(20,20,20,0.14)]
        "
      >
        {/* Window header */}
        <div className="flex items-center justify-between border-b border-black/[0.07] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
            </div>

            <span className="ml-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-black/45">
              Product Advisor
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#54A9A3]" />
            <span className="text-[11px] font-medium text-black/45">
              Knowledge connected
            </span>
          </div>
        </div>

        {/* Question */}
        <div className="border-b border-black/[0.07] bg-[#FAFAF7] px-6 py-6">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/40">
            Customer question
          </div>

          <p className="max-w-[470px] text-[17px] font-medium leading-[1.45] text-[#141414]">
            I need an outdoor Cat6A cable for an industrial environment with
            continuous flex. What should I use?
          </p>
        </div>

        {/* Answer */}
        <div className="px-6 py-6">
          <div className="mb-5 flex items-start gap-3">
            <div
              className="
                mt-0.5 flex h-8 w-8 shrink-0
                items-center justify-center
                rounded-lg bg-[#54A9A3]
                text-sm font-bold text-white
              "
            >
              P
            </div>

            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#54A9A3]">
                Protolithic
              </div>

              <p className="mt-1 text-[14px] leading-[1.55] text-black/70">
                Based on the product catalog and technical documentation, these
                products best match your requirements.
              </p>
            </div>
          </div>

          {/* Products */}
          <div className="grid grid-cols-2 gap-3 max-[520px]:grid-cols-1">
            {products.map((product) => (
              <div
                key={product.name}
                className="
                  rounded-xl border border-black/[0.08]
                  bg-[#FAFAF7] p-4
                  transition
                  hover:-translate-y-0.5
                  hover:border-[#54A9A3]/40
                  hover:shadow-md
                "
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFCA12]">
                  <CableIcon />
                </div>

                <h3 className="text-[13px] font-semibold text-[#141414]">
                  {product.name}
                </h3>

                <p className="mt-1 text-[11px] leading-[1.45] text-black/50">
                  {product.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        rounded-md bg-[#54A9A3]/10
                        px-2 py-1
                        text-[9px] font-semibold
                        text-[#327E79]
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Why */}
          <div className="mt-5 rounded-xl border border-[#54A9A3]/15 bg-[#54A9A3]/[0.06] p-4">
            <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#327E79]">
              Why these match
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] text-black/65">
              <Requirement>Cat6A performance</Requirement>
              <Requirement>Outdoor rated</Requirement>
              <Requirement>Industrial environment</Requirement>
              <Requirement>Continuous flex</Requirement>
            </div>
          </div>

          {/* Sources */}
          <div className="mt-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-black/40">
                Sources
              </span>

              <span className="text-[10px] font-medium text-[#327E79]">
                3 company sources
              </span>
            </div>

            <div className="divide-y divide-black/[0.06] border-y border-black/[0.06]">
              {sources.map((source, index) => (
                <div
                  key={source.title}
                  className="flex items-center gap-3 py-2.5"
                >
                  <span
                    className="
                      flex h-5 w-5 shrink-0 items-center justify-center
                      rounded bg-black/[0.05]
                      text-[9px] font-semibold text-black/45
                    "
                  >
                    {index + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[11px] font-medium text-black/70">
                      {source.title}
                    </div>
                  </div>

                  <span className="text-[9px] text-black/35">
                    {source.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom status */}
        <div className="flex items-center justify-between border-t border-black/[0.07] bg-[#FAFAF7] px-6 py-3">
          <span className="text-[10px] text-black/40">
            Answers grounded in your content
          </span>

          <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#327E79]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#54A9A3]" />
            Sources verified
          </div>
        </div>
      </div>

      {/* Floating signal card */}
      <div
        className="
          absolute -bottom-7 -left-8
          rounded-xl border border-black/[0.08]
          bg-white px-4 py-3
          shadow-[0_15px_40px_rgba(20,20,20,0.12)]
          max-[880px]:hidden
        "
      >
        <div className="text-[9px] font-semibold uppercase tracking-[0.14em] text-black/35">
          Customer signal captured
        </div>

        <div className="mt-1 flex items-center gap-2">
          <span className="text-[13px] font-semibold text-[#141414]">
            Continuous flex
          </span>

          <span className="rounded bg-[#FFCA12]/30 px-1.5 py-0.5 text-[9px] font-semibold">
            Product intent
          </span>
        </div>
      </div>
    </div>
  );
}

function Requirement({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#54A9A3] text-[9px] font-bold text-white">
        ✓
      </span>
      <span>{children}</span>
    </div>
  );
}

function CableIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M4 12h10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14 8v8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14 9h3.5A2.5 2.5 0 0 1 20 11.5v1A2.5 2.5 0 0 1 17.5 15H14"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="5" cy="12" r="2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
