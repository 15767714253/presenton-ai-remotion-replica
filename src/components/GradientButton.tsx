import { COLORS, GRADIENT } from "../theme";

export const GradientButton: React.FC<{
  width: number;
  height: number;
  fontSize?: number;
  label?: string;
  pressed?: number;
  style?: React.CSSProperties;
}> = ({ width, height, fontSize = 28, label = "AI Generation", pressed = 0, style }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 999,
      background: GRADIENT,
      position: "relative",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: height * 0.16,
      color: COLORS.white,
      fontSize,
      fontWeight: 500,
      letterSpacing: "-0.025em",
      boxShadow:
        "0 0 0 1px rgba(255,255,255,0.24) inset, 0 12px 44px rgba(136,55,255,0.28), 0 0 54px rgba(24,232,253,0.12)",
      transform: `scale(${1 - pressed * 0.045})`,
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 1,
        borderRadius: 999,
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.2), transparent 40%, rgba(95,20,197,0.22))",
      }}
    />
    <svg width={height * 0.37} height={height * 0.37} viewBox="0 0 32 32" fill="none" style={{ position: "relative" }}>
      <path
        d="M16 2L18.8 11.2L28 14L18.8 16.8L16 26L13.2 16.8L4 14L13.2 11.2L16 2Z"
        fill="white"
      />
      <path d="M26 20L27.1 23.9L31 25L27.1 26.1L26 30L24.9 26.1L21 25L24.9 23.9L26 20Z" fill="white" />
    </svg>
    <span style={{ position: "relative" }}>{label}</span>
  </div>
);
