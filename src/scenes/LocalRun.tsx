import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { progress, range, reveal } from "../lib/anim";
import { COLORS } from "../theme";

const AppleIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M15.9 12.7C15.9 9.7 18.3 8.3 18.4 8.2C17 8 14.9 9 14.2 9C13.5 9 11.7 8.2 10.4 8.2C7.6 8.2 5 10.4 5 14.7C5 17.3 6 20 7.4 21.8C8.1 22.6 8.9 23.5 10 23.4C11.1 23.4 11.5 22.7 12.8 22.7C14.1 22.7 14.5 23.4 15.6 23.4C16.8 23.4 17.6 22.6 18.4 21.7C19.2 20.7 19.6 19.7 19.6 19.7C19.6 19.7 15.9 18.3 15.9 12.7Z"
      fill="white"
    />
    <path d="M13.4 5.8C14.1 4.9 14.5 3.7 14.4 2.5C13.4 2.6 12.2 3.2 11.5 4.1C10.8 4.9 10.4 6.1 10.5 7.3C11.6 7.4 12.7 6.7 13.4 5.8Z" fill="white" />
  </svg>
);

const WindowsIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M2 4.3L9.4 3.3V10.4H2V4.3ZM10.8 3.1L20 2V10.4H10.8V3.1ZM2 11.6H9.4V18.7L2 17.7V11.6ZM10.8 11.6H20V20L10.8 18.9V11.6Z" fill="white" />
  </svg>
);

const LinuxIcon: React.FC = () => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="13" rx="2" stroke="white" strokeWidth="1.6" />
    <path d="M7 20H17M9 17L8 20M15 17L16 20" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const DockerIcon: React.FC = () => (
  <svg width="31" height="25" viewBox="0 0 34 26" fill="none">
    <path
      d="M5 13H26C25.3 18.8 20.8 23 13.7 23C8.9 23 5.7 21 4.1 18.5L2.2 17.2L3.2 15.6C3.8 14.7 4.3 13.8 5 13Z"
      stroke="white"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M7 13V9H11V13M12 13V9H16V13M17 13V9H21V13M12 8V4H16V8M17 8V4H21V8" stroke="white" strokeWidth="1.4" />
    <path d="M24 7C25.4 5.8 26.8 5.2 28.7 5.2" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const Pill: React.FC<{
  label: string;
  icon: React.ReactNode;
  x: number;
  enter: number;
}> = ({ label, icon, x, enter }) => {
  const frame = useCurrentFrame();
  const amount = reveal(frame, enter, 22);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 0,
        height: 72,
        padding: "0 25px",
        borderRadius: 999,
        border: "1.6px solid rgba(200,200,205,0.7)",
        background: "rgba(10,10,12,0.58)",
        display: "flex",
        alignItems: "center",
        gap: 13,
        fontSize: 27,
        fontWeight: 450,
        color: COLORS.white,
        opacity: amount,
        transform: `translateY(${(1 - amount) * 20}px) scale(${0.82 + amount * 0.18})`,
        backdropFilter: "blur(4px)",
      }}
    >
      {icon}
      {label}
    </div>
  );
};

const MiniDeckCard: React.FC<{
  x: number;
  y: number;
  background: string;
  children: React.ReactNode;
}> = ({ x, y, background, children }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 330,
      height: 214,
      overflow: "hidden",
      background,
      boxShadow: "0 2px 6px rgba(16,8,30,0.18)",
    }}
  >
    {children}
  </div>
);

const DeckScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const cards = reveal(frame, 17, 30);
  return (
    <div
      style={{
        position: "absolute",
        left: 33,
        top: 34,
        width: 1134,
        height: 828,
        borderRadius: 10,
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #f7f0ff 0%, #f0e6fb 48%, #e7daf7 100%)",
      }}
    >
      <div style={{ opacity: cards, transform: `translateY(${(1 - cards) * 20}px)` }}>
        <MiniDeckCard x={40} y={44} background="linear-gradient(160deg,#f6f9f8,#dce6e7)">
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 42%, rgba(58,88,114,0.35) 100%)" }} />
          <div style={{ position: "absolute", left: 104, top: 59, width: 145, textAlign: "center", fontSize: 22, lineHeight: 1.03, fontWeight: 570, color: "#133e56", letterSpacing: "-0.04em" }}>
            Social Media
            <br />
            Marketing Report
          </div>
          <div style={{ position: "absolute", inset: "125px 30px -36px", background: "repeating-linear-gradient(75deg, transparent 0 12px, rgba(147,182,206,0.55) 13px 22px)", transform: "perspective(180px) rotateX(44deg)" }} />
        </MiniDeckCard>
        <MiniDeckCard x={400} y={44} background="linear-gradient(135deg,#262628,#111113)">
          <div style={{ position: "absolute", left: 0, right: 0, top: 72, textAlign: "center", fontFamily: "Georgia, serif", color: "#fff", fontSize: 31 }}>Pitch Deck</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 118, textAlign: "center", color: "rgba(255,255,255,0.46)", fontSize: 7, letterSpacing: "0.31em" }}>WORKFORCE OPERATIONS PLATFORM</div>
        </MiniDeckCard>
        <MiniDeckCard x={760} y={44} background="#fbf9f5">
          <div style={{ position: "absolute", left: 28, top: 29, width: 12, height: 78, borderRadius: 12, background: "#1187e5" }} />
          <div style={{ position: "absolute", left: 47, top: 30, width: 12, height: 48, borderRadius: 12, background: "#42adf8" }} />
          <div style={{ position: "absolute", left: 81, top: 42, color: "#12365f", fontSize: 28, fontWeight: 650, letterSpacing: "-0.05em" }}>Company&apos;s</div>
          <div style={{ position: "absolute", left: 84, top: 78, color: "#12365f", fontSize: 20 }}>Report</div>
          <div style={{ position: "absolute", left: 86, top: 130, color: "#8393a6", fontSize: 9 }}>John Doe</div>
          <div style={{ position: "absolute", right: 25, bottom: 28, width: 12, height: 70, borderRadius: 12, background: "#1187e5" }} />
          <div style={{ position: "absolute", right: 43, bottom: 28, width: 12, height: 42, borderRadius: 12, background: "#42adf8" }} />
        </MiniDeckCard>
        <MiniDeckCard x={40} y={310} background="linear-gradient(135deg,#2431b5,#1f288d)">
          <div style={{ position: "absolute", left: 0, right: 0, top: 89, textAlign: "center", fontFamily: "Georgia, serif", color: "#fff", fontSize: 26 }}>PowerPoint Template</div>
        </MiniDeckCard>
        <MiniDeckCard x={400} y={310} background="#f7f3ed">
          <div style={{ position: "absolute", left: 30, top: 48, color: "#22252c", fontSize: 10, letterSpacing: "0.15em" }}>PRESENTON</div>
          <div style={{ position: "absolute", left: 84, top: 78, width: 170, color: "#22252c", fontSize: 25, lineHeight: 0.95, fontWeight: 620, letterSpacing: "-0.05em" }}>
            SOCIAL MEDIA
            <br />
            MARKETING
            <br />
            REPORT
          </div>
        </MiniDeckCard>
        <MiniDeckCard x={760} y={310} background="#880012">
          <div style={{ position: "absolute", left: 35, top: 44, color: "#fff", fontSize: 33, fontWeight: 730, lineHeight: 0.9, letterSpacing: "-0.04em" }}>
            ABOUT
            <br />
            MYSELF
          </div>
          <div style={{ position: "absolute", right: 30, top: 14, width: 108, height: 108, borderRadius: "50%", background: "radial-gradient(circle at 45% 34%, #f3c8b2, #af735f 67%, #66382f)" }} />
          <div style={{ position: "absolute", right: 22, top: 3, width: 124, height: 56, borderRadius: "50% 50% 30% 30%", background: "#2b1d1c" }} />
        </MiniDeckCard>
        <MiniDeckCard x={40} y={576} background="linear-gradient(135deg,#551663,#2b0d3f)">
          <div style={{ position: "absolute", left: 33, top: 33, color: "#fff", fontSize: 39, lineHeight: 0.88, fontWeight: 720, letterSpacing: "-0.05em" }}>
            Pitch
            <br />
            Deck
          </div>
        </MiniDeckCard>
        <MiniDeckCard x={400} y={576} background="#1c985c">
          <div style={{ position: "absolute", left: 0, right: 0, top: 61, textAlign: "center", color: "#fff", fontSize: 24, lineHeight: 1.04, fontWeight: 550, letterSpacing: "-0.035em" }}>
            Social Media
            <br />
            Marketing Report
          </div>
          <div style={{ position: "absolute", inset: "130px 24px -42px", background: "repeating-linear-gradient(72deg, transparent 0 13px, rgba(168,242,209,0.35) 14px 27px)", transform: "perspective(190px) rotateX(42deg)" }} />
        </MiniDeckCard>
        <MiniDeckCard x={760} y={576} background="#f9f6f0">
          <div style={{ position: "absolute", left: 30, top: 39, color: "#26303a", fontSize: 9, letterSpacing: "0.14em" }}>ANNUAL REVIEW</div>
          <div style={{ position: "absolute", left: 35, top: 75, color: "#102b5b", fontSize: 39, fontWeight: 600, lineHeight: 0.92, letterSpacing: "-0.05em" }}>
            Annual
            <br />
            Report
          </div>
          <div style={{ position: "absolute", right: 20, bottom: 18, width: 12, height: 70, borderRadius: 12, background: "#2e6fe7" }} />
        </MiniDeckCard>
      </div>
    </div>
  );
};

export const LocalRun: React.FC = () => {
  const frame = useCurrentFrame();
  const rise = reveal(frame, 0, 42);
  const titleStart = 64;
  const titleCount = Math.max(0, Math.min(12, Math.floor((frame - titleStart) * 0.72)));
  const title = "Runs Locally";
  const sceneExit = progress(frame, 123, 135);
  const laptopTop = interpolate(frame, [0, 35, 70], [850, 515, 490], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const titleOpacity = range(frame, 56, 65, [0, 1]) * (1 - sceneExit);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 165,
          textAlign: "center",
          opacity: titleOpacity,
          transform: `translateY(${(1 - range(frame, 56, 70, [0, 1])) * 20}px)`,
          zIndex: 20,
        }}
      >
        <div style={{ position: "relative", display: "inline-block", fontSize: 80, height: 98, fontWeight: 560, letterSpacing: "-0.05em" }}>
          <span style={{ color: "rgba(255,255,255,0.09)" }}>{title}</span>
          <span style={{ position: "absolute", left: 0, top: 0, color: COLORS.white, whiteSpace: "nowrap" }}>
            {title.slice(0, titleCount)}
          </span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 297,
          width: 950,
          height: 72,
          transform: "translateX(-50%)",
          opacity: titleOpacity,
          zIndex: 21,
        }}
      >
        <Pill label="macOS" icon={<AppleIcon />} x={0} enter={55} />
        <Pill label="Windows" icon={<WindowsIcon />} x={238} enter={60} />
        <Pill label="Linux" icon={<LinuxIcon />} x={500} enter={65} />
        <Pill label="Docker" icon={<DockerIcon />} x={720} enter={70} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 356,
          top: laptopTop,
          width: 1208,
          height: 900,
          borderRadius: "34px 34px 26px 26px",
          padding: 16,
          background: "linear-gradient(145deg, #3b3b3d 0%, #1c1c1e 48%, #111113 100%)",
          border: "2px solid rgba(180,180,184,0.34)",
          boxShadow:
            "0 12px 45px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.12), 0 0 80px rgba(52,29,100,0.17)",
          opacity: rise,
          transform: `translateY(${(1 - rise) * 170}px) scale(${1 - sceneExit * 0.06})`,
          filter: `blur(${sceneExit * 8}px)`,
        }}
      >
        <div style={{ position: "absolute", left: "50%", top: 7, width: 86, height: 5, borderRadius: 5, background: "#0b0b0c", transform: "translateX(-50%)", opacity: 0.84 }} />
        <DeckScreen />
      </div>
      <AbsoluteFill
        style={{
          background: "rgba(255,255,255,0.9)",
          mixBlendMode: "screen",
          opacity: range(frame, 126, 132, [0, 0.5]) * (1 - range(frame, 133, 135, [0, 1])),
        }}
      />
    </AbsoluteFill>
  );
};
