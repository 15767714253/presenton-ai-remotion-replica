import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { progress, range } from "../lib/anim";
import { COLORS } from "../theme";

const wordStyle: React.CSSProperties = {
  position: "absolute",
  fontFamily: '"Inter Variable", "Inter", sans-serif',
  fontSize: 150,
  fontWeight: 485,
  letterSpacing: "-0.055em",
  color: COLORS.white,
  whiteSpace: "nowrap",
  lineHeight: 1,
};

const titleStyle: React.CSSProperties = {
  ...wordStyle,
  fontWeight: 470,
  letterSpacing: "-0.02em",
  transformOrigin: "left center",
};

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 12], [1.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const openExit = progress(frame, 33, 43);
  const aiIn = range(frame, 37, 46, [0, 1]);
  const presentationIn = progress(frame, 45, 61);
  const engineIn = progress(frame, 70, 82);
  const finalGlow = range(frame, 76, 96, [0, 1]);
  const sourceIn = range(frame, 13, 23, [0, 1]);
  const openAiIn = range(frame, 20, 29, [0, 1]);
  const flash = range(frame, 0, 4, [0.6, 0], Easing.out(Easing.quad));

  const aiX = interpolate(frame, [37, 46, 62], [960, 256, 182], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const presentationX = interpolate(presentationIn, [0, 1], [1700, 353]);
  const engineX = interpolate(engineIn, [0, 1], [1900, 1272]);
  const presentationOpacity = Math.min(aiIn, range(frame, 45, 52, [0, 1]));
  const engineOpacity = range(frame, 70, 77, [0, 1]);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 104%, rgba(68,31,143,0.18), transparent 48%)",
          opacity: finalGlow,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 508,
          fontSize: 236,
          fontWeight: 470,
          letterSpacing: "-0.065em",
          color: COLORS.white,
          opacity: 1 - range(frame, 4, 10, [0, 1]),
          transform: `translate(-50%, -50%) scale(${1 + frame * 0.09})`,
          filter: `blur(${range(frame, 4, 10, [0, 8])}px)`,
          whiteSpace: "nowrap",
        }}
      >
        Open
      </div>

      <div
        style={{
          position: "absolute",
          left: interpolate(frame, [0, 7, 30], [530, 531, 220], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.cubic),
          }),
          top: 458,
          transform: `scaleX(1.3) scale(${enter}) translateX(${-openExit * 760}px)`,
          transformOrigin: "left center",
          opacity: range(frame, 3, 10, [0, 1]) * (1 - openExit),
          filter: `blur(${openExit * 14}px)`,
          whiteSpace: "nowrap",
          display: "flex",
          alignItems: "baseline",
          gap: 72,
          zIndex: 5,
        }}
      >
        <span style={{ ...wordStyle, position: "relative" }}>Open</span>
        <span
          style={{
            ...wordStyle,
            position: "relative",
            color: COLORS.white,
            opacity: sourceIn,
            transform: `translateX(${(1 - sourceIn) * 80}px)`,
            filter: `blur(${(1 - sourceIn) * 8}px)`,
          }}
        >
          source
        </span>
        <span
          style={{
            ...wordStyle,
            position: "relative",
            color: "#9d9da2",
            opacity: openAiIn,
            transform: `translateX(${(1 - openAiIn) * 65}px)`,
          }}
        >
          AI
        </span>
      </div>

      <div
        style={{
          ...titleStyle,
          left: aiX,
          top: 458,
          opacity: aiIn,
          filter: `blur(${(1 - aiIn) * 7}px)`,
          transform: "scale(0.85, 0.75)",
          zIndex: 8,
        }}
      >
        AI
      </div>
      <div
        style={{
          ...titleStyle,
          left: presentationX,
          top: 458,
          opacity: presentationOpacity,
          filter: `blur(${(1 - range(frame, 50, 58, [0, 1])) * 5}px)`,
          transform: "scale(1.008, 0.75)",
          zIndex: 8,
        }}
      >
        presentation
      </div>
      <div
        style={{
          ...titleStyle,
          left: engineX,
          top: 458,
          opacity: engineOpacity,
          filter: `blur(${(1 - range(frame, 72, 80, [0, 1])) * 5}px)`,
          transform: "scale(1.02, 0.75)",
          zIndex: 8,
        }}
      >
        engine
      </div>

      <div
        style={{
          position: "absolute",
          left: 1080,
          top: 618,
          width: 26,
          height: 2,
          borderRadius: 4,
          background: "rgba(255,255,255,0.2)",
          opacity: finalGlow * 0.35,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.9), transparent 62%)",
          opacity: flash,
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};
