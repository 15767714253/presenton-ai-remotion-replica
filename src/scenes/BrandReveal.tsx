import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BrandGlitch, BrandLockup } from "../components/Brand";
import { range, reveal } from "../lib/anim";

export const BrandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = reveal(frame, 2, 30);
  const glitch = range(frame, 52, 68, [0, 1], Easing.in(Easing.cubic));
  const scale = interpolate(enter, [0, 1], [0.7, 1]);
  const opacity = interpolate(frame, [0, 7, 62, 68], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          position: "absolute",
          width: 850,
          height: 420,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(111,42,232,0.19), transparent 64%)",
          filter: "blur(18px)",
          opacity: enter * (1 - glitch),
        }}
      />
      <div
        style={{
          position: "relative",
          opacity,
          transform: `scale(${scale * (1 + glitch * 0.08)}) translateX(${glitch * 18}px)`,
          filter: `blur(${glitch * 7}px)`,
        }}
      >
        <BrandLockup frame={frame} start={20} logoSize={286} textSize={90} />
        <BrandGlitch frame={frame} amount={glitch} />
        <div
          style={{
            position: "absolute",
            inset: -40,
            opacity: glitch * 0.65,
            background:
              "linear-gradient(180deg, transparent 44%, rgba(255,255,255,0.2) 49%, transparent 52%, transparent 67%, rgba(255,255,255,0.14) 70%, transparent 73%)",
            filter: `blur(${glitch * 10}px)`,
            transform: `scaleX(${1 + glitch * 1.2})`,
            mixBlendMode: "screen",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
