export function ComingSoon({ glyph, title, body }: { glyph: string; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-(--border-strong) bg-(--surface) px-6 py-15 text-center">
      <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-(--blue-50) text-[17px] font-extrabold text-trulu-blue">{glyph}</div>
      <div className="font-display text-[18px] font-extrabold">{title}</div>
      <div className="mx-auto mt-2 max-w-[380px] text-[13.5px] leading-relaxed text-(--grey-500)">{body}</div>
    </div>
  );
}
