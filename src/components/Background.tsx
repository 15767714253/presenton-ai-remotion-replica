import { AbsoluteFill, useCurrentFrame } from "remotion";

const hash = (value: number) => {
  const raw = Math.sin(value * 127.1 + 311.7) * 43758.5453123;
  return raw - Math.floor(raw);
};

const STARS = Array.from({ length: 340 }, (_, index) => {
  const x = hash(index + 1) * 100;
  const y = Math.pow(hash(index + 41), 1.32) * 100;
  const size = 0.45 + Math.pow(hash(index + 83), 3) * 2.3;
  const opacity = 0.12 + hash(index + 127) * 0.46;
  const phase = hash(index + 191) * Math.PI * 2;
  const speed = 0.008 + hash(index + 239) * 0.018;
  const cross = hash(index + 293) > 0.86;
  return { x, y, size, opacity, phase, speed, cross };
});

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: "#010102", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 112%, rgba(61, 31, 131, 0.58) 0%, rgba(31, 15, 68, 0.24) 32%, transparent 67%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "-12%",
          right: "-12%",
          bottom: "-19%",
          height: "45%",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(50, 77, 255, 0.22) 0%, rgba(120, 38, 241, 0.17) 35%, transparent 72%)",
          filter: "blur(42px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "28%",
          right: "28%",
          bottom: "-4%",
          height: "12%",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(124, 73, 255, 0.42) 0%, rgba(75, 35, 160, 0.18) 48%, transparent 76%)",
          filter: "blur(28px)",
        }}
      />
      {STARS.map((star, index) => {
        const twinkle = 0.72 + Math.sin(frame * star.speed + star.phase) * 0.28;
        const size = star.size * (star.cross ? 1.1 : 1);
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: size,
              height: star.cross ? size * 3.2 : size,
              borderRadius: size,
              background: "#dfe5ff",
              opacity: star.opacity * twinkle,
              boxShadow: star.cross ? "0 0 6px rgba(210, 220, 255, 0.7)" : undefined,
              transform: `translate(-50%, -50%) rotate(${star.cross ? 0 : 0}deg)`,
            }}
          />
        );
      })}
      {STARS.filter((star) => star.cross).map((star, index) => (
        <div
          key={`h-${index}`}
          style={{
            position: "absolute",
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size * 3.2,
            height: star.size,
            borderRadius: star.size,
            background: "#dfe5ff",
            opacity: star.opacity * 0.7,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 48%, transparent 33%, rgba(0, 0, 0, 0.28) 70%, rgba(0, 0, 0, 0.82) 105%)",
        }}
      />
      <AbsoluteFill className="grain" />
    </AbsoluteFill>
  );
};
