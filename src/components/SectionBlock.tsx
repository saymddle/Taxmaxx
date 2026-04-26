import type { CodeSection } from "@/lib/types";

export function SectionBlock({ section }: { section: CodeSection }) {
  return (
    <section className="rounded-lg border border-stone-200 bg-white p-6 shadow-[0_10px_30px_rgba(30,35,26,0.05)]">
      <h2 className="text-lg font-semibold text-stone-950">{section.heading}</h2>
      <p className="mt-3 leading-7 text-stone-600">{section.body}</p>
    </section>
  );
}
