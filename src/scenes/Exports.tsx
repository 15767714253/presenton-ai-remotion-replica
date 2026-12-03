import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { Cursor } from "../components/Cursor";
import { GradientButton } from "../components/GradientButton";
import { progress, range, reveal } from "../lib/anim";
import { COLORS, GRADIENT } from "../theme";

export const HighFidelity: React.FC = () => {
  const frame = useCurrentFrame();
  const join = progress(frame, 8, 28);
  const buttonIn = reveal(frame, 8, 26);
  const click = range(frame, 51, 53, [0, 1], Easing.out(Easing.cubic));
  const press = range(frame, 50, 52, [0, 1]) * (1 - range(frame, 54, 59, [0, 1]));
  const exit = progress(frame, 58, 66);
  const highX = interpolate(join, [0, 1], [1110, 415]);
  const highY = interpolate(join, [0, 1], [520, 466]);
  const fidelityX = interpolate(join, [0, 1], [1190, 723]);
  const fidelityY = interpolate(join, [0, 1], [590, 466]);
  const cursorX = interpolate(frame, [37, 50, 57], [1500, 1370, 1373], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorY = interpolate(frame, [37, 50, 57], [736, 584, 590], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 1 - exit,
          transform: `scale(${1 + exit * 0.11})`,
          filter: `blur(${exit * 10}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: highX,
            top: highY,
            fontSize: 124,
            fontWeight: 500,
            letterSpacing: "-0.03em",
            color: COLORS.white,
            opacity: range(frame, 0, 7, [0, 1]),
            transform: `translateX(${(1 - range(frame, 0, 7, [0, 1])) * 48}px) scaleY(0.66)`,
            transformOrigin: "left center",
          }}
        >
          High
        </div>
        <div
          style={{
            position: "absolute",
            left: fidelityX,
            top: fidelityY,
            fontSize: 124,
            fontWeight: 500,
            letterSpacing: "-0.03em",
            color: COLORS.white,
            opacity: range(frame, 6, 13, [0, 1]),
            transform: `translateX(${(1 - range(frame, 6, 13, [0, 1])) * 55}px) scaleY(0.66)`,
            transformOrigin: "left center",
          }}
        >
          fidelity
        </div>
        <div
          style={{
            position: "absolute",
            left: 1128,
            top: 466,
            opacity: buttonIn,
            transform: `scale(${0.78 + buttonIn * 0.22})`,
          }}
        >
          <GradientButton
            width={440}
            height={150}
            fontSize={44}
            label="Exports"
            pressed={press}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 1215,
            top: 484,
            width: 300,
            height: 118,
            borderRadius: 999,
            border: "2px solid rgba(255,255,255,0.65)",
            opacity: click * 0.6,
            transform: `scale(${0.7 + click * 0.85})`,
          }}
        />
      </div>
      <Cursor
        x={cursorX}
        y={cursorY}
        scale={1.8}
        click={press}
        style={{ opacity: range(frame, 35, 42, [0, 1]) * (1 - exit) }}
      />
      <AbsoluteFill
        style={{
          background: "rgba(255,255,255,0.92)",
          mixBlendMode: "screen",
          opacity: range(frame, 59, 63, [0, 0.55]) * (1 - range(frame, 64, 66, [0, 1])),
        }}
      />
    </AbsoluteFill>
  );
};

const FolderGraphic: React.FC = () => (
  <svg width="840" height="690" viewBox="0 0 840 690" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="docGradient" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#c03cff" />
        <stop offset="0.48" stopColor="#7168ff" />
        <stop offset="1" stopColor="#1ce9ff" />
      </linearGradient>
      <linearGradient id="folderFill" x1="0" y1="0" x2="0.7" y2="1">
        <stop offset="0" stopColor="#171719" />
        <stop offset="1" stopColor="#0c0c0d" />
      </linearGradient>
      <filter id="folderGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
    </defs>
    <path
      d="M118 228C118 190 149 160 187 160H365C391 160 411 171 430 196L469 244H644C685 244 715 274 715 314V562C715 603 686 630 646 630H178C136 630 108 603 108 562V302C108 272 119 246 138 228Z"
      fill="url(#folderFill)"
      stroke="#67676c"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <g opacity="0.64" filter="url(#folderGlow)">
      <rect x="430" y="310" width="91" height="225" rx="46" fill="url(#docGradient)" />
      <rect x="522" y="340" width="64" height="190" rx="36" fill="url(#docGradient)" />
    </g>
    <rect x="430" y="310" width="91" height="225" rx="46" fill="url(#docGradient)" />
    <rect x="522" y="340" width="64" height="190" rx="36" fill="url(#docGradient)" />
    <path
      d="M83 399C83 365 111 338 145 338H691C726 338 754 368 761 403L789 618C795 660 763 694 720 694H145C101 694 68 660 76 618L83 399Z"
      fill="url(#folderFill)"
      stroke="#68686c"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path
      d="M84 408C84 375 111 348 145 348H691C725 348 752 377 759 411"
      fill="none"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="1.3"
    />
    <path d="M113 641L759 621" stroke="rgba(255,255,255,0.08)" strokeWidth="1.4" />
  </svg>
);

const GradientFile: React.FC<{
  label: string;
  width: number;
  x: number;
  y: number;
  rotation: number;
  amount: number;
}> = ({ label, width, x, y, rotation, amount }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width,
      height: 80,
      borderRadius: 999,
      background: GRADIENT,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      color: "white",
      fontSize: 32,
      fontWeight: 470,
      letterSpacing: "-0.025em",
      boxShadow: "0 10px 38px rgba(100,45,255,0.22), inset 0 1px 0 rgba(255,255,255,0.3)",
      opacity: amount,
      transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${0.55 + amount * 0.45})`,
    }}
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.6" />
      <path d="M9 12H15M12 9V15" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
    {label}
  </div>
);

const OutlineFile: React.FC<{
  label: string;
  width: number;
  x: number;
  y: number;
  rotation: number;
  amount: number;
}> = ({ label, width, x, y, rotation, amount }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width,
      height: 78,
      borderRadius: 999,
      border: "1.6px solid rgba(116,116,121,0.88)",
      background: "rgba(12,12,14,0.78)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      color: "#e8e8ea",
      fontSize: 31,
      letterSpacing: "-0.02em",
      opacity: amount,
      transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${0.55 + amount * 0.45})`,
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.045), 0 8px 28px rgba(0,0,0,0.32)",
    }}
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M6 3H14L19 8V21H6V3Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M14 3V8H19M9 12H16M9 16H15" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
    {label}
  </div>
);

export const ExportFiles: React.FC = () => {
  const frame = useCurrentFrame();
  const folderIn = reveal(frame, 0, 28);
  const spread = progress(frame, 26, 84);
  const vanish = progress(frame, 121, 134);
  const labelAmount = range(frame, 20, 38, [0, 1]) * (1 - vanish);
  const presentationX = interpolate(spread, [0, 1], [960, 430]);
  const presentationY = interpolate(spread, [0, 1], [770, 280]);
  const reportX = interpolate(spread, [0, 1], [960, 1170]);
  const reportY = interpolate(spread, [0, 1], [770, 500]);
  const pdfX = interpolate(spread, [0, 1], [960, 960]);
  const pdfY = interpolate(spread, [0, 1], [770, 230]);
  const pptxX = interpolate(spread, [0, 1], [960, 1510]);
  const pptxY = interpolate(spread, [0, 1], [770, 300]);
  const drift = Math.sin(frame * 0.09) * 4;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 1 - vanish,
          transform: `scale(${1 + vanish * 0.18})`,
          filter: `blur(${vanish * 13}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 615,
            top: 465 + (1 - folderIn) * 110 + drift,
            width: 840,
            height: 690,
            opacity: folderIn,
            transform: `scale(${0.72 * (0.82 + folderIn * 0.18)}, ${0.67 * (0.82 + folderIn * 0.18)})`,
            transformOrigin: "top left",
          }}
        >
          <FolderGraphic />
        </div>
        <GradientFile label="Presentation" width={350} x={presentationX} y={presentationY} rotation={-27} amount={labelAmount} />
        <GradientFile label="Report" width={275} x={reportX} y={reportY + drift} rotation={18} amount={labelAmount} />
        <OutlineFile label="PDF" width={245} x={pdfX} y={pdfY - drift} rotation={-13} amount={labelAmount} />
        <OutlineFile label="PPTX" width={265} x={pptxX} y={pptxY + drift} rotation={9} amount={labelAmount} />
      </div>
      <AbsoluteFill
        style={{
          background: "rgba(255,255,255,0.94)",
          mixBlendMode: "screen",
          opacity: range(frame, 124, 128, [0, 0.7]) * (1 - range(frame, 129, 134, [0, 1])),
        }}
      />
    </AbsoluteFill>
  );
};
