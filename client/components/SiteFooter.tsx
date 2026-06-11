import Container from "./Container";
import Logo from "./Logo";
import { Button, ArrowIcon } from "./Button";

export default function SiteFooter() {
  return (
    <section
      id="connect"
      className="relative overflow-hidden pt-[118px] pb-[60px] text-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(560px_360px_at_50%_-10%,rgba(57,166,80,0.12),transparent_65%)]"
      />
      <Container className="relative">
        <h2 className="mx-auto mb-3.5 max-w-[760px] font-display text-[clamp(32px,4vw,52px)] font-medium leading-[1.04] tracking-[-0.01em] text-ink">
          See what your visitors are really trying to learn.
        </h2>
        <p className="mb-[34px] text-lg text-body">
          Connect your website and start turning questions into direction.
        </p>
        <Button href="#connect">
          Connect your website <ArrowIcon />
        </Button>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-[18px] border-t border-line2 pt-[30px] pb-2.5 max-[520px]:flex-col max-[520px]:items-start">
          <div className="flex items-center gap-3">
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px] border border-line2 bg-bg2">
              <Logo className="h-6 w-6" />
            </span>
            <span className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
              Query<span className="text-leaf">base</span>
            </span>
          </div>
          <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-muted">
            A Traceable Knowledge System
          </span>
          <small className="font-mono text-[11.5px] tracking-[0.05em] text-muted">
            © 2026 Querybase
          </small>
        </div>
      </Container>
    </section>
  );
}
