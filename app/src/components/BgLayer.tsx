export function BgLayer() {
  return (
    <div className="bg-layer" aria-hidden="true">
      <span className="sh ring" style={{ top: "14%", left: "34%", width: 120, height: 120, borderWidth: 14, borderColor: "var(--trulu-cyan)", animation: "floatA 19s var(--ease-out) infinite" }} />
      <span className="sh dot" style={{ top: "70%", left: "40%", width: 64, height: 64, background: "var(--coral)", animation: "floatB 23s var(--ease-out) infinite" }} />
      <span className="sh dot" style={{ top: "24%", left: "82%", width: 40, height: 40, background: "var(--amber)", animation: "floatC 17s var(--ease-out) infinite" }} />
      <span className="sh pill" style={{ top: "82%", left: "74%", width: 104, height: 34, background: "var(--purple)", animation: "floatA 27s var(--ease-out) infinite" }} />
      <span className="sh plus" style={{ top: "12%", left: "60%", fontSize: 70, color: "var(--green)", animation: "floatB 21s var(--ease-out) infinite" }}>+</span>
      <span className="sh plus" style={{ top: "58%", left: "88%", fontSize: 48, color: "var(--pink)", animation: "floatC 25s var(--ease-out) infinite" }}>+</span>
      <span className="sh ring" style={{ top: "52%", left: "56%", width: 70, height: 70, borderWidth: 10, borderColor: "var(--amber)", animation: "floatC 29s var(--ease-out) infinite" }} />
      <span className="sh dot" style={{ top: "40%", left: "46%", width: 26, height: 26, background: "var(--trulu-blue)", animation: "floatA 15s var(--ease-out) infinite" }} />
    </div>
  );
}
