// Deterministic star positions — no random values to avoid hydration mismatch
const STARS: { id: number; top: number; left: number; size: number; delay: number }[] = [
  { id: 1,  top: 3,  left: 8,  size: 2, delay: 0.0 },
  { id: 2,  top: 6,  left: 55, size: 3, delay: 0.4 },
  { id: 3,  top: 9,  left: 82, size: 2, delay: 0.8 },
  { id: 4,  top: 4,  left: 28, size: 2, delay: 1.2 },
  { id: 5,  top: 12, left: 65, size: 3, delay: 0.3 },
  { id: 6,  top: 16, left: 18, size: 2, delay: 0.9 },
  { id: 7,  top: 20, left: 44, size: 2, delay: 1.5 },
  { id: 8,  top: 22, left: 91, size: 3, delay: 0.6 },
  { id: 9,  top: 27, left: 35, size: 2, delay: 1.1 },
  { id: 10, top: 31, left: 70, size: 2, delay: 0.2 },
  { id: 11, top: 35, left: 10, size: 3, delay: 1.7 },
  { id: 12, top: 38, left: 52, size: 2, delay: 0.5 },
  { id: 13, top: 43, left: 77, size: 2, delay: 1.3 },
  { id: 14, top: 47, left: 23, size: 3, delay: 0.8 },
  { id: 15, top: 51, left: 88, size: 2, delay: 0.1 },
  { id: 16, top: 55, left: 40, size: 2, delay: 1.6 },
  { id: 17, top: 60, left: 62, size: 3, delay: 0.7 },
  { id: 18, top: 64, left: 15, size: 2, delay: 1.0 },
  { id: 19, top: 68, left: 85, size: 2, delay: 1.4 },
  { id: 20, top: 73, left: 48, size: 3, delay: 0.3 },
  { id: 21, top: 77, left: 29, size: 2, delay: 1.8 },
  { id: 22, top: 82, left: 72, size: 2, delay: 0.6 },
  { id: 23, top: 86, left: 5,  size: 3, delay: 1.1 },
  { id: 24, top: 90, left: 58, size: 2, delay: 0.9 },
  { id: 25, top: 94, left: 38, size: 2, delay: 1.5 },
  { id: 26, top: 97, left: 80, size: 3, delay: 0.4 },
  { id: 27, top: 8,  left: 95, size: 2, delay: 1.9 },
  { id: 28, top: 45, left: 2,  size: 2, delay: 0.7 },
  { id: 29, top: 72, left: 97, size: 3, delay: 1.2 },
  { id: 30, top: 33, left: 3,  size: 2, delay: 0.5 },
];

const NEBULAS = [
  { id: 1, top: 10, left: 15, size: 520, color: "rgba(124,92,255,0.12)", delay: 0 },
  { id: 2, top: 55, left: 62, size: 440, color: "rgba(28,176,246,0.10)", delay: 8 },
  { id: 3, top: 75, left: 8,  size: 380, color: "rgba(88,204,2,0.07)",   delay: 15 },
  { id: 4, top: 30, left: 80, size: 340, color: "rgba(255,200,0,0.07)",  delay: 5 },
];

export function SpaceBackground() {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      style={{
        background:
          "linear-gradient(160deg, #080B22 0%, #111540 30%, #0D1F4A 65%, #0A1228 100%)",
      }}
    >
      {/* Nebula glow blobs */}
      {NEBULAS.map((n, i) => (
        <div
          key={n.id}
          className={i % 2 === 0 ? "absolute rounded-full blur-3xl animate-drift" : "absolute rounded-full blur-3xl animate-drift2"}
          style={{
            top: `${n.top}%`,
            left: `${n.left}%`,
            width: n.size,
            height: n.size,
            background: `radial-gradient(circle, ${n.color}, transparent 70%)`,
            animationDelay: `${n.delay}s`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}

      {/* Stars */}
      {STARS.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
