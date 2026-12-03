import {
  AbsoluteFill,
  Easing,
  useCurrentFrame,
} from "remotion";
import { progress, range, reveal } from "../lib/anim";
import { COLORS } from "../theme";

const ProviderIcon: React.FC<{ kind: string }> = ({ kind }) => {
  if (kind === "chatgpt") {
    return (
      <svg width="33" height="33" viewBox="0 0 34 34" fill="none">
        {[0, 60, 120].map((rotation) => (
          <ellipse
            key={rotation}
            cx="17"
            cy="17"
            rx="13.2"
            ry="6.1"
            stroke="#d9d9dd"
            strokeWidth="1.8"
            transform={`rotate(${rotation} 17 17)`}
          />
        ))}
      </svg>
    );
  }
  if (kind === "anthropic") {
    return (
      <svg width="37" height="37" viewBox="0 0 38 38" fill="none">
        {Array.from({ length: 10 }).map((_, index) => (
          <line
            key={index}
            x1="19"
            y1="19"
            x2="19"
            y2="4"
            stroke="#ff7a53"
            strokeWidth="2.5"
            strokeLinecap="round"
            transform={`rotate(${index * 36} 19 19)`}
          />
        ))}
        <circle cx="19" cy="19" r="4.3" fill="#ff7a53" />
      </svg>
    );
  }
  if (kind === "ollama") {
    return (
      <svg width="37" height="31" viewBox="0 0 38 32" fill="none">
        <path d="M8 25V13C8 8 12 4 19 4C26 4 30 8 30 13V25" stroke="#e7e7e9" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 8L6 3M28 8L32 3" stroke="#e7e7e9" strokeWidth="2" strokeLinecap="round" />
        <circle cx="14" cy="14" r="1.7" fill="#e7e7e9" />
        <circle cx="24" cy="14" r="1.7" fill="#e7e7e9" />
        <path d="M14 21H24" stroke="#e7e7e9" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "google") {
    return (
      <svg width="33" height="33" viewBox="0 0 36 36" fill="none">
        <path d="M31.5 18.2C31.5 16.9 31.4 15.9 31.2 14.9H18V20.6H25.7C25.3 22.7 23.4 25.4 18 25.4C14.3 25.4 11.3 22.4 11.3 18.6C11.3 14.8 14.3 11.8 18 11.8C20.1 11.8 21.8 12.6 22.7 13.4L27.1 9.1C24.6 6.8 21.5 5.5 18 5.5C10.8 5.5 5 11.4 5 18.6C5 25.8 10.8 31.7 18 31.7C25.6 31.7 30.6 26.3 30.6 18.6C30.6 18.4 30.6 18.3 30.6 18.2H18" fill="none" />
        <path d="M5.8 12.1L10.7 15.7C12.1 12.7 15 10.7 18.5 10.7C20.3 10.7 21.9 11.3 23.1 12.3L27.2 8.2C24.6 5.8 21.5 4.5 18 4.5C12.5 4.5 7.8 7.6 5.8 12.1Z" fill="#EA4335" />
        <path d="M18 32C21.9 32 25.3 30.7 27.7 28.4L23.3 24.4C21.8 25.5 20.1 26.2 18 26.2C14.7 26.2 12 24.2 10.5 21.3L5.3 24.9C7.4 29.1 12.3 32 18 32Z" fill="#34A853" />
        <path d="M10.5 21.3C10.1 20.1 9.8 18.8 9.8 17.5C9.8 16.2 10.1 14.9 10.5 13.7L5.3 10.1C3.8 12.4 3 15.4 3 18.6C3 21.8 3.8 24.7 5.3 27L10.5 21.3Z" fill="#FBBC05" />
        <path d="M18 31C22.1 31 25.5 29.6 27.8 27.3L23.5 23.3C21.9 24.5 20 25.3 18 25.3C14.9 25.3 12.3 23.5 10.8 20.9L5.6 24.5C7.8 28.7 12.6 31 18 31Z" fill="#4285F4" />
      </svg>
    );
  }
  return (
    <svg width="31" height="31" viewBox="0 0 34 34" fill="none">
      <path d="M5 10L19 4L16 12L28 7L21 18L30 16L17 29L18 21L5 25L12 16L5 10Z" stroke="#dcdce0" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M15 14L20 17L15 21" stroke="#dcdce0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const ProviderPill: React.FC<{
  label: string;
  kind: string;
  x: number;
  y: number;
  rotation: number;
  enter: number;
}> = ({ label, kind, x, y, rotation, enter }) => {
  const frame = useCurrentFrame();
  const amount = reveal(frame, enter, 24);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 215,
        height: 70,
        borderRadius: 999,
        border: "1.5px solid rgba(85,85,90,0.72)",
        background: "linear-gradient(145deg, #202022, #141416)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 28px rgba(0,0,0,0.32)",
        display: "flex",
        alignItems: "center",
        gap: 17,
        padding: "0 22px",
        color: "#d7d7da",
        fontSize: 22,
        fontWeight: 470,
        opacity: amount,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${0.72 + amount * 0.28})`,
        transformOrigin: "center",
        whiteSpace: "nowrap",
      }}
    >
      <ProviderIcon kind={kind} />
      {label}
    </div>
  );
};

const PanelGraphic: React.FC = () => (
  <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="panelFill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#111113" />
        <stop offset="0.65" stopColor="#0d0d0f" />
        <stop offset="1" stopColor="#09090a" />
      </linearGradient>
    </defs>
    <path
      d="M0 0H790C837 0 810 125 853 188C929 302 827 468 864 584C904 707 862 796 832 861L766 1080H0V0Z"
      fill="url(#panelFill)"
    />
    <path
      d="M790 0C837 0 810 125 853 188C929 302 827 468 864 584C904 707 862 796 832 861L766 1080"
      fill="none"
      stroke="#66666a"
      strokeWidth="2.1"
    />
    <rect x="0" y="0" width="720" height="1080" fill="url(#panelGlow)" opacity="0" />
  </svg>
);

export const Providers: React.FC = () => {
  const frame = useCurrentFrame();
  const turn = range(frame, 0, 40, [-88, 0], Easing.out(Easing.cubic));
  const circleIn = reveal(frame, 0, 28);
  const sceneExit = progress(frame, 78, 90);
  const textIn = range(frame, 6, 18, [0, 1]);

  return (
    <AbsoluteFill style={{ background: "transparent" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `rotate(${turn}deg) scale(${1 + sceneExit * 0.14})`,
          transformOrigin: "960px 500px",
          filter: `blur(${sceneExit * 7}px)`,
          opacity: 1 - sceneExit,
        }}
      >
        <PanelGraphic />
        <div
          style={{
            position: "absolute",
            left: 960,
            top: 500,
            width: 478,
            height: 478,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 38% 24%, #2b2b2d 0%, #1d1d1f 52%, #141416 100%)",
            boxShadow:
              "inset 0 1px 1px rgba(255,255,255,0.05), inset 0 -24px 56px rgba(0,0,0,0.18), 0 20px 80px rgba(0,0,0,0.24)",
            transform: `translate(-50%, -50%) scale(${0.82 + circleIn * 0.18})`,
            border: "1px solid rgba(255,255,255,0.015)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              textAlign: "center",
              color: COLORS.white,
              fontSize: 34,
              lineHeight: 1.18,
              fontWeight: 520,
              letterSpacing: "-0.035em",
              opacity: textIn,
              transform: `translateY(${(1 - textIn) * 10}px)`,
            }}
          >
            Connect
            <br />
            Your Provider
          </div>
        </div>
        <ProviderPill label="ChatGPT" kind="chatgpt" x={420} y={178} rotation={-43} enter={25} />
        <ProviderPill label="Anthropic" kind="anthropic" x={296} y={333} rotation={-18} enter={31} />
        <ProviderPill label="Ollama" kind="ollama" x={258} y={497} rotation={0} enter={37} />
        <ProviderPill label="Google" kind="google" x={339} y={662} rotation={23} enter={43} />
        <ProviderPill label="OpenRouter" kind="openrouter" x={515} y={792} rotation={43} enter={49} />
      </div>
      <AbsoluteFill
        style={{
          background: "rgba(255,255,255,0.86)",
          mixBlendMode: "screen",
          opacity: range(frame, 81, 86, [0, 0.45]) * (1 - range(frame, 87, 90, [0, 1])),
        }}
      />
    </AbsoluteFill>
  );
};
