const SHAPES = [
  { left: "6%", top: "20%", size: 10, color: "#fff", shape: "dot" },
  { left: "14%", top: "70%", size: 7, color: "#fff", shape: "dot" },
  { left: "24%", top: "35%", size: 14, color: "rgba(255,255,255,.7)", shape: "ring" },
  { left: "40%", top: "15%", size: 8, color: "#fff", shape: "dot" },
  { left: "52%", top: "78%", size: 18, color: "rgba(255,255,255,.55)", shape: "ring" },
  { left: "63%", top: "30%", size: 6, color: "#fff", shape: "dot" },
  { left: "72%", top: "62%", size: 10, color: "#fff", shape: "dot" },
  { left: "83%", top: "22%", size: 22, color: "rgba(255,255,255,.5)", shape: "pill" },
  { left: "90%", top: "70%", size: 8, color: "#fff", shape: "dot" },
  { left: "34%", top: "55%", size: 6, color: "#fff", shape: "dot" },
  { left: "58%", top: "12%", size: 12, color: "rgba(255,255,255,.6)", shape: "ring" },
  { left: "10%", top: "48%", size: 9, color: "#fff", shape: "dot" },
];

export function HeroConfetti() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-85" aria-hidden="true">
      {SHAPES.map((s, i) => (
        <span
          key={i}
          className="absolute"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.shape === "pill" ? s.size / 2.4 : s.size,
            borderRadius: 999,
            background: s.shape === "ring" ? "transparent" : s.color,
            border: s.shape === "ring" ? `2px solid ${s.color}` : undefined,
          }}
        />
      ))}
    </div>
  );
}
