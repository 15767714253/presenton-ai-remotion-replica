import { COLORS } from "../theme";

export const BrandMark: React.FC<{
  size?: number;
  style?: React.CSSProperties;
}> = ({ size = 280, style }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background:
        "radial-gradient(circle at 38% 31%, #9d55ff 0%, #8b37fa 28%, #7b27ee 58%, #6c18df 100%)",
      boxShadow:
        "inset 0 1px 1px rgba(255,255,255,0.24), inset 0 -10px 24px rgba(25,0,83,0.36), 0 0 52px rgba(125,42,243,0.16)",
      display: "grid",
      placeItems: "center",
      ...style,
    }}
  >
    <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 100 100" fill="none">
      <path
        d="M28 16V75L47 73V60L75 43C85 37 86 24 78 18C73 14 66 12 56 12H31C29 12 28 13 28 16Z"
        stroke="white"
        strokeWidth="6.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M46 39L67 49L47 59V39Z"
        stroke="white"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      <path d="M38 32V64" stroke="white" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  </div>
);

export const BrandLockup: React.FC<{
  frame: number;
  start: number;
  logoSize?: number;
  textSize?: number;
  style?: React.CSSProperties;
}> = ({ frame, start, logoSize = 286, textSize = 90, style }) => {
  const text = "Presenton AI";
  const count = Math.max(
    0,
    Math.min(text.length, Math.floor((frame - start) * 0.72)),
  );
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: logoSize * 0.3,
        ...style,
      }}
    >
      <BrandMark size={logoSize} />
      <div
        style={{
          position: "relative",
          width: textSize * 8.32,
          height: textSize,
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            fontSize: textSize,
            fontWeight: 570,
            letterSpacing: "-0.045em",
            lineHeight: 1,
            color: COLORS.white,
            transform: "scaleX(1.9)",
            transformOrigin: "left top",
          }}
        >
          <span style={{ opacity: 0.1 }}>{text}</span>
          <span
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              textShadow: "0 0 26px rgba(255,255,255,0.08)",
            }}
          >
            {text.slice(0, count)}
          </span>
        </div>
      </div>
    </div>
  );
};

export const BrandGlitch: React.FC<{
  frame: number;
  amount: number;
}> = ({ frame, amount }) => {
  if (amount <= 0) return null;
  const slices = [0.18, 0.42, 0.68, 0.84];
  return (
    <>
      {slices.map((slice, index) => (
        <div
          key={slice}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${slice * 100}%`,
            height: `${10 + index * 2}%`,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 34%, rgba(255,255,255,0.06) 70%, transparent 100%)",
            filter: `blur(${5 + amount * 12}px)`,
            transform: `translateX(${Math.sin(frame * (5 + index) + index) * 120 * amount}px) scaleX(${1 + amount * 0.7})`,
            opacity: amount * (0.25 + index * 0.1),
            mixBlendMode: "screen",
          }}
        />
      ))}
    </>
  );
};
