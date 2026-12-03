import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";
import { range, typed } from "../lib/anim";

const Word: React.FC<{
  text: string;
  start: number;
  end: number;
}> = ({ text, start, end }) => {
  const frame = useCurrentFrame();
  const visible = typed(text, frame, start, 0.9);
  const entrance = range(frame, start, start + 5, [0, 1], Easing.out(Easing.cubic));
  const exit = range(frame, end - 10, end, [0, 1], Easing.in(Easing.cubic));
  const trail = Math.round(exit * 7);

  if (frame < start - 1 || frame >= end) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: entrance,
      }}
    >
      {Array.from({ length: trail }).map((_, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            fontSize: 56,
            fontWeight: 500,
            letterSpacing: "-0.045em",
            color: `rgba(255,255,255,${0.18 - index * 0.018})`,
            transform: `translateX(${(index + 1) * (13 + exit * 26) * (index % 2 === 0 ? 1 : -1)}px) scaleX(${1 + index * 0.12})`,
            filter: `blur(${2 + index * 1.1}px)`,
            whiteSpace: "nowrap",
          }}
        >
          {visible}
        </div>
      ))}
      <div
        style={{
          position: "relative",
          fontSize: 56,
          fontWeight: 500,
          letterSpacing: "-0.045em",
          color: COLORS.white,
          opacity: 1 - exit * 0.72,
          transform: `scaleX(${1 + exit * 1.2}) skewX(${exit * -4}deg)`,
          filter: `blur(${exit * 9}px)`,
          textShadow: `${exit * 28}px 0 rgba(255,255,255,0.35), ${-exit * 24}px 0 rgba(255,255,255,0.24)`,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ color: "rgba(255,255,255,0.1)" }}>{text}</span>
        <span style={{ position: "absolute", left: 0, top: 0 }}>{visible}</span>
        {visible.length > 0 && visible.length < text.length ? (
          <span
            style={{
              position: "absolute",
              left: visible.length * 28.4,
              top: 5,
              width: 2,
              height: 47,
              background: "rgba(255,255,255,0.78)",
            }}
          />
        ) : null}
      </div>
    </div>
  );
};

export const Intro: React.FC = () => (
  <AbsoluteFill>
    <Word text="Polished AI presentations" start={4} end={40} />
    <Word text="Shouldn't" start={43} end={60} />
    <Word text="Require" start={61} end={77} />
    <Word text="Subscriptions" start={79} end={99} />
    <AbsoluteFill
      style={{
        background: "rgba(0,0,0,0.5)",
        opacity: interpolate(
          useCurrentFrame(),
          [96, 106],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
      }}
    />
  </AbsoluteFill>
);
