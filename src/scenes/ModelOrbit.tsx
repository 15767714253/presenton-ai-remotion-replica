import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { progress, range } from "../lib/anim";
import { COLORS } from "../theme";

type Model = {
  label: string;
  startAngle: number;
  color: string;
  mark: "text" | "qwen" | "mistral" | "openai" | "grok";
};

const MODELS: Model[] = [
  { label: "deepseek", startAngle: -118, color: "#526fff", mark: "text" },
  { label: "Qwen3.5", startAngle: -72, color: "#4b7fff", mark: "qwen" },
  { label: "Mistral", startAngle: -28, color: "#f4f4f5", mark: "mistral" },
  { label: "GPT-OSS", startAngle: 18, color: "#f1f1f3", mark: "text" },
  { label: "Grok", startAngle: 62, color: "#e9e9ec", mark: "grok" },
  { label: "OpenAI", startAngle: 108, color: "#f3f3f4", mark: "openai" },
  { label: "Llama", startAngle: 154, color: "#dedee2", mark: "text" },
  { label: "Z.ai", startAngle: 200, color: "#f8f8f9", mark: "text" },
];

const QwenMark: React.FC = () => (
  <svg width="64" height="57" viewBox="0 0 70 62" fill="none">
    <path
      d="M39 7C30 7 21 12 20 22C13 21 8 26 9 32C10 37 16 40 22 38C25 46 34 53 45 51C57 49 64 39 61 29C68 25 69 17 63 14C60 12 56 13 54 15C51 10 45 7 39 7Z"
      stroke="#4a7eff"
      strokeWidth="4.7"
      strokeLinejoin="round"
    />
    <path d="M24 30C29 27 36 26 42 29C48 32 52 36 54 41" stroke="#4a7eff" strokeWidth="4.4" strokeLinecap="round" />
    <circle cx="28" cy="22" r="2.1" fill="#4a7eff" />
    <path d="M42 6L50 1L51 10" stroke="#4a7eff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const OpenAIMark: React.FC = () => (
  <svg width="65" height="65" viewBox="0 0 70 70" fill="none">
    {[0, 60, 120].map((rotation) => (
      <ellipse
        key={rotation}
        cx="35"
        cy="35"
        rx="25"
        ry="11.5"
        stroke="white"
        strokeWidth="3.5"
        transform={`rotate(${rotation} 35 35)`}
      />
    ))}
  </svg>
);

const MistralMark: React.FC = () => (
  <svg width="66" height="60" viewBox="0 0 70 62" fill="none">
    {[0, 1, 2, 3].map((index) => (
      <path
        key={index}
        d={`M${12 + index * 13} 51V${13 + (index % 2) * 11}L${19 + index * 13} ${8 + (index % 2) * 10}V51`}
        fill="white"
      />
    ))}
    <path d="M9 48H61" stroke="white" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const GrokMark: React.FC = () => (
  <svg width="71" height="64" viewBox="0 0 76 68" fill="none">
    <path d="M13 10L61 56" stroke="white" strokeWidth="6" strokeLinecap="round" />
    <path d="M61 10L13 56" stroke="white" strokeWidth="6" strokeLinecap="round" opacity="0.16" />
    <path d="M25 9L55 55" stroke="white" strokeWidth="3.6" strokeLinecap="round" />
  </svg>
);

const ModelMark: React.FC<{ model: Model }> = ({ model }) => {
  if (model.mark === "qwen") return <QwenMark />;
  if (model.mark === "openai") return <OpenAIMark />;
  if (model.mark === "mistral") return <MistralMark />;
  if (model.mark === "grok") return <GrokMark />;
  return (
    <div
      style={{
        color: model.color,
        fontSize: model.label === "deepseek" ? 37 : 40,
        fontWeight: model.label === "Z.ai" ? 700 : 450,
        letterSpacing: "-0.055em",
        fontStyle: model.label === "Llama" ? "italic" : "normal",
        whiteSpace: "nowrap",
      }}
    >
      {model.label}
    </div>
  );
};

const ModelDisc: React.FC<{
  model: Model;
  index: number;
  frame: number;
}> = ({ model, index, frame }) => {
  const angle = model.startAngle + frame * 0.26;
  const radians = (angle * Math.PI) / 180;
  const x = 960 + Math.cos(radians) * 515;
  const y = 528 + Math.sin(radians) * 378;
  const depth = (Math.sin(radians) + 1) / 2;
  const scale = 0.84 + depth * 0.24;
  const rotation = angle + 32 + Math.sin(frame * 0.018 + index) * 3;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 196,
        height: 232,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
        zIndex: 10 + Math.round(depth * 20),
        borderRadius: "50%",
        background:
          "radial-gradient(ellipse at 36% 27%, #38383d 0%, #232326 31%, #111113 66%, #050506 100%)",
        border: "1.5px solid rgba(151,151,158,0.35)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.22), inset -12px -13px 23px rgba(0,0,0,0.54), 0 25px 42px rgba(0,0,0,0.66)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "-20%",
          top: "-75%",
          width: "145%",
          height: "170%",
          borderRadius: "50%",
          background:
            "linear-gradient(116deg, transparent 34%, rgba(255,255,255,0.13) 43%, rgba(255,255,255,0.02) 54%, transparent 64%)",
          transform: "rotate(-18deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 7,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.035)",
        }}
      />
      <div style={{ position: "relative", transform: "rotate(-10deg)" }}>
        <ModelMark model={model} />
      </div>
    </div>
  );
};

export const ModelOrbit: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 28], [560, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const opacity = range(frame, 0, 11, [0, 1]);
  const exit = progress(frame, 108, 120);
  const useText = Math.max(0, Math.min(3, Math.floor((frame - 19) * 0.75)));
  const anyText = Math.max(0, Math.min(9, Math.floor((frame - 26) * 0.75)));

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: opacity * (1 - exit),
          transform: `translateX(${enter}px) scale(${1 + exit * 0.18}) rotate(${exit * -5}deg)`,
          filter: `blur(${exit * 9}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 960,
            top: 528,
            width: 720,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(52,35,108,0.16), transparent 67%)",
            transform: "translate(-50%, -50%)",
            filter: "blur(26px)",
          }}
        />
        {MODELS.map((model, index) => (
          <ModelDisc key={model.label} model={model} index={index} frame={frame} />
        ))}
        <div
          style={{
            position: "absolute",
            left: 960,
            top: 528,
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            color: COLORS.white,
            fontSize: 42,
            lineHeight: 1.05,
            fontWeight: 500,
            letterSpacing: "-0.055em",
            zIndex: 40,
            opacity: range(frame, 16, 23, [0, 1]),
          }}
        >
          <div style={{ height: 46 }}>
            {"Use".slice(0, useText)}
            {useText < 3 ? <span style={{ opacity: 0.22 }}>{"Use".slice(useText)}</span> : null}
          </div>
          <div style={{ height: 52, marginTop: 2 }}>
            {"Any Model".slice(0, anyText)}
            {anyText < 9 ? <span style={{ opacity: 0.22 }}>{"Any Model".slice(anyText)}</span> : null}
          </div>
        </div>
      </div>
      <AbsoluteFill
        style={{
          background: "rgba(255,255,255,0.92)",
          mixBlendMode: "screen",
          opacity: range(frame, 111, 116, [0, 0.55]) * (1 - range(frame, 117, 120, [0, 1])),
        }}
      />
    </AbsoluteFill>
  );
};
