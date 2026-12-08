interface SectionHeaderProps {
  redText: string;
  slateText: string;
  eyebrow?: string;
  id?: string;
}

/**
 * Reusable section title matching the presentation's signature red + slate header
 * and 3px teal (#2ea8c5) horizontal rule.
 */
export function SectionHeader({
  redText,
  slateText,
  eyebrow,
  id,
}: SectionHeaderProps) {
  return (
    <div id={id} className="mb-10 scroll-mt-24">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2ea8c5]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-[family-name:var(--font-poppins)] text-2xl font-extrabold uppercase tracking-tight sm:text-3xl lg:text-[32px]">
        <span className="text-[#c20000]">{redText}</span>{" "}
        <span className="text-[#475569]">{slateText}</span>
      </h2>
      <div className="mt-3 h-[3px] w-full rounded-full bg-[#2ea8c5]" />
    </div>
  );
}
