export default function SectionGlow() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[324px] -left-[324px] z-0 h-[652px] w-[652px] select-none opacity-[0.15] blur-[150px]"
        style={{ background: "var(--section-glow-background)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[652px] w-[652px] -translate-x-1/2 -translate-y-1/2 select-none opacity-10 blur-[150px]"
        style={{ background: "var(--section-glow-background)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[324px] -bottom-[324px] z-0 h-[652px] w-[652px] select-none opacity-[0.15] blur-[150px]"
        style={{ background: "var(--section-glow-background)" }}
      />
    </>
  );
}
