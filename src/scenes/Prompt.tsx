import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { Cursor } from "../components/Cursor";
import { GradientButton } from "../components/GradientButton";
import { COLORS } from "../theme";
import { progress, range, reveal, typed } from "../lib/anim";

const PencilIcon: React.FC = () => (
  <svg width="47" height="47" viewBox="0 0 28 28" fill="none">
    <path
      d="M4 24L5 18.8L18.7 5.1C19.6 4.2 21 4.2 21.9 5.1L22.9 6.1C23.8 7 23.8 8.4 22.9 9.3L9.2 23L4 24Z"
      stroke="#f3f3f4"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M16.8 7L21 11.2" stroke="#f3f3f4" strokeWidth="1.8" />
  </svg>
);

const Sparkles: React.FC<{ amount: number }> = ({ amount }) => {
  const dots = [
    { x: -165, y: -58, s: 0.65, delay: 0 },
    { x: 145, y: -78, s: 0.9, delay: 4 },
    { x: 188, y: 50, s: 0.52, delay: 7 },
    { x: -128, y: 74, s: 0.78, delay: 10 },
  ];
  return (
    <>
      {dots.map((dot, index) => (
        <svg
          key={index}
          width={20 * dot.s}
          height={20 * dot.s}
          viewBox="0 0 20 20"
          style={{
            position: "absolute",
            left: 960 + dot.x,
            top: 540 + dot.y,
            opacity: amount * (0.72 - dot.delay * 0.025),
            transform: `scale(${amount}) rotate(${index * 12}deg)`,
          }}
        >
          <path d="M10 1L11.7 8.3L19 10L11.7 11.7L10 19L8.3 11.7L1 10L8.3 8.3L10 1Z" fill="#e5d8ff" />
        </svg>
      ))}
    </>
  );
};

export const Prompt: React.FC = () => {
  const frame = useCurrentFrame();
  const cardIn = reveal(frame, 1, 24);
  const cardOut = progress(frame, 51, 68);
  const buttonMorph = progress(frame, 51, 72);
  const click = range(frame, 89, 91, [0, 1], Easing.out(Easing.cubic));
  const press = range(frame, 88, 90, [0, 1]) * (1 - range(frame, 91, 97, [0, 1]));
  const flash = range(frame, 105, 117, [0, 1], Easing.in(Easing.quad));
  const cursorX = interpolate(
    frame,
    [72, 88, 95],
    [1340, 1115, 1122],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) },
  );
  const cursorY = interpolate(
    frame,
    [72, 88, 95],
    [760, 620, 628],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) },
  );
  const cardWidth = 1708;
  const cardHeight = 468;
  const cardLeft = 140;
  const cardTop = 328;
  const startCenterX = 1622;
  const startCenterY = 655;
  const buttonWidth = interpolate(buttonMorph, [0, 1], [357, 700]);
  const buttonHeight = interpolate(buttonMorph, [0, 1], [94, 180]);
  const buttonCenterX = interpolate(buttonMorph, [0, 1], [startCenterX, 960]);
  const buttonCenterY = interpolate(buttonMorph, [0, 1], [startCenterY, 540]);
  const buttonOpacity = Math.min(
    range(frame, 7, 18, [0, 1]),
    1 - range(frame, 108, 118, [0, 1]),
  );
  const description = typed(
    "Start with your idea... we'll handle the slides",
    frame,
    4,
    1.15,
  );

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: cardLeft,
          top: cardTop,
          width: cardWidth,
          height: cardHeight,
          borderRadius: 20,
          border: "1.5px solid rgba(130,130,138,0.72)",
          background:
            "linear-gradient(120deg, rgba(19,19,21,0.96), rgba(10,10,12,0.94))",
          boxShadow:
            "0 20px 80px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.035)",
          opacity: cardIn * (1 - cardOut),
          transform: `translateY(${(1 - cardIn) * 38 + cardOut * 16}px) scale(${0.965 + cardIn * 0.035 - cardOut * 0.018})`,
          filter: `blur(${cardOut * 6}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 51,
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 52,
            fontWeight: 450,
            color: COLORS.white,
            letterSpacing: "-0.02em",
          }}
        >
          <PencilIcon />
          Write prompt
        </div>
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 136,
            fontSize: 36,
            fontWeight: 430,
            color: "#c8c8cc",
            letterSpacing: "-0.015em",
          }}
        >
          {description}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: buttonCenterX,
          top: buttonCenterY,
          opacity: buttonOpacity,
          transform: "translate(-50%, -50%)",
          zIndex: 15,
        }}
      >
        <GradientButton
          width={buttonWidth}
          height={buttonHeight}
          fontSize={interpolate(buttonMorph, [0, 1], [28, 50])}
          pressed={press}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: buttonWidth,
            height: buttonHeight,
            borderRadius: 999,
            border: "2px solid rgba(255,255,255,0.7)",
            opacity: click * (1 - range(frame, 91, 100, [0, 1])) * 0.9,
            transform: `translate(-50%, -50%) scale(${1 + progress(frame, 89, 100) * 0.8})`,
          }}
        />
      </div>

      <svg
        width="220"
        height="220"
        viewBox="0 0 220 220"
        style={{
          position: "absolute",
          left: 850,
          top: 430,
          opacity: click * 0.7,
          transform: `scale(${0.35 + click * 1.25})`,
        }}
      >
        <circle cx="110" cy="110" r="72" stroke="rgba(255,255,255,0.52)" strokeWidth="2" fill="none" />
        <circle cx="110" cy="110" r="98" stroke="rgba(184,128,255,0.38)" strokeWidth="1.5" fill="none" />
      </svg>

      <Sparkles amount={click * (1 - flash)} />
      <Cursor
        x={cursorX}
        y={cursorY}
        scale={2.05}
        click={press}
        style={{ opacity: range(frame, 69, 76, [0, 1]) * (1 - flash) }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.95) 0%, rgba(167,88,255,0.9) 19%, rgba(58,23,118,0.4) 42%, transparent 68%)",
          opacity: flash,
          zIndex: 30,
        }}
      />
      <AbsoluteFill
        style={{ background: "#000", opacity: range(frame, 113, 123, [0, 1]), zIndex: 31 }}
      />
    </AbsoluteFill>
  );
};
