import {
  AbsoluteFill,
  Easing,
  useCurrentFrame,
} from "remotion";
import { pop, progress, range, reveal } from "../lib/anim";

type CardProps = {
  left: number;
  top: number;
  width: number;
  height: number;
  rotate?: number;
  enter: number;
  children: React.ReactNode;
  zIndex?: number;
  depth?: number;
};

const SlideCard: React.FC<CardProps> = ({
  left,
  top,
  width,
  height,
  rotate = 0,
  enter,
  children,
  zIndex = 1,
  depth = 1,
}) => {
  const frame = useCurrentFrame();
  const entrance = pop(frame, enter, 30);
  const driftX = Math.sin((frame + enter * 2) * 0.035) * 4 * depth;
  const driftY = Math.cos((frame + enter) * 0.028) * 7 * depth;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        height,
        borderRadius: 10,
        overflow: "hidden",
        transform: `translate(${(1 - entrance) * (left < 960 ? -110 : 110) + driftX}px, ${(1 - entrance) * -175 + driftY}px) rotate(${rotate}deg) scale(${0.76 + entrance * 0.24})`,
        opacity: entrance,
        zIndex,
        boxShadow:
          "0 18px 70px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.09), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
    >
      {children}
    </div>
  );
};

const AnnualReport: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "radial-gradient(ellipse at 90% 10%, #0d266e 0%, #071b59 43%, #041344 100%)",
      fontFamily: "Inter Variable, sans-serif",
      color: "#f5f7ff",
    }}
  >
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 880 560"
      style={{ position: "absolute", inset: 0, opacity: 0.56 }}
    >
      <path
        d="M730 -55C570 55 520 210 704 200C905 188 915 378 742 438C610 483 686 584 858 590"
        stroke="#263d8e"
        strokeWidth="86"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M28 32H58M28 32V59M826 32H854M854 32V59"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.5"
      />
    </svg>
    <div style={{ position: "absolute", left: 62, top: 55, fontSize: 11, letterSpacing: "0.02em", opacity: 0.46 }}>
      ANNUAL REVIEW
    </div>
    <div
      style={{
        position: "absolute",
        left: 58,
        top: 125,
        fontSize: 88,
        fontWeight: 570,
        lineHeight: 0.93,
        letterSpacing: "-0.052em",
      }}
    >
      Annual
      <br />
      Report
    </div>
    <div
      style={{
        position: "absolute",
        left: 62,
        top: 404,
        width: 355,
        fontSize: 10,
        lineHeight: 1.6,
        letterSpacing: "0.01em",
        opacity: 0.58,
      }}
    >
      A YEAR OF SHIPPING, LEARNING, AND BUILDING THE FUTURE OF
      PRESENTATION CREATION.
    </div>
    <div style={{ position: "absolute", right: 40, top: 35, fontSize: 9, opacity: 0.58 }}>
      PRESENTON / 2026
    </div>
    <div style={{ position: "absolute", left: 62, bottom: 37, fontSize: 9, opacity: 0.45 }}>
      01 — ANNUAL REPORT
    </div>
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      style={{ position: "absolute", right: 295, bottom: 208 }}
    >
      <path d="M16 2L18.5 13.5L30 16L18.5 18.5L16 30L13.5 18.5L2 16L13.5 13.5L16 2Z" fill="white" />
    </svg>
  </div>
);

const QuoteCard: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "linear-gradient(135deg, #28282a, #19191b)",
      padding: 26,
      color: "#ececef",
    }}
  >
    <div style={{ fontSize: 29, lineHeight: 1.03, fontWeight: 600, letterSpacing: "-0.04em" }}>
      “This is a sample quote used for placeholder content in presentations.”
    </div>
    <div style={{ position: "absolute", left: 28, bottom: 20, fontSize: 9, opacity: 0.48 }}>
      INSIGHT / 03
    </div>
  </div>
);

const CompanyReport: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "#faf9f7", color: "#0c315d" }}>
    <div style={{ position: "absolute", left: 19, top: 30, width: 12, height: 76, borderRadius: 12, background: "#087ee4" }} />
    <div style={{ position: "absolute", left: 37, top: 32, width: 12, height: 46, borderRadius: 12, background: "#37a9ff" }} />
    <div style={{ position: "absolute", left: 65, top: 33, fontSize: 33, fontWeight: 650, letterSpacing: "-0.05em" }}>
      Company&apos;s
    </div>
    <div style={{ position: "absolute", left: 68, top: 68, fontSize: 23, letterSpacing: "-0.03em" }}>Report</div>
    <div style={{ position: "absolute", left: 68, top: 126, fontSize: 10, color: "#718096" }}>John Doe</div>
    <div style={{ position: "absolute", left: 68, top: 151, fontSize: 6, letterSpacing: "0.08em", color: "#99a6b7" }}>
      ANNUAL MEETING / JANUARY 2026
    </div>
    <div style={{ position: "absolute", right: 20, bottom: 28, width: 13, height: 70, borderRadius: 12, background: "#087ee4" }} />
    <div style={{ position: "absolute", right: 39, bottom: 28, width: 13, height: 42, borderRadius: 12, background: "#37a9ff" }} />
  </div>
);

const PitchDeckTeal: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "linear-gradient(140deg, #173c46, #0d2830)",
      color: "#f2f7f7",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div style={{ fontFamily: "Georgia, serif", fontSize: 31, letterSpacing: "-0.02em" }}>Pitch Deck</div>
    <div style={{ marginTop: 8, fontSize: 7, opacity: 0.56, letterSpacing: "0.3em" }}>WORKFORCE OPERATIONS PLATFORM</div>
    <div style={{ position: "absolute", left: 20, bottom: 16, fontSize: 6, opacity: 0.44 }}>CONFIDENTIAL</div>
  </div>
);

const AboutMyself: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "#870011", color: "#fff" }}>
    <div style={{ position: "absolute", left: 29, top: 31, fontSize: 28, lineHeight: 0.94, fontWeight: 700, letterSpacing: "-0.04em" }}>
      ABOUT
      <br />
      MYSELF
    </div>
    <div style={{ position: "absolute", left: 30, top: 104, width: 82, height: 1, background: "rgba(255,255,255,0.6)" }} />
    <div style={{ position: "absolute", right: 18, bottom: 0, width: 150, height: 153, borderTopLeftRadius: 80, borderTopRightRadius: 80, background: "linear-gradient(180deg, #c9a891, #7c4b3c)" }}>
      <div style={{ position: "absolute", left: 37, top: 19, width: 92, height: 92, borderRadius: "50%", background: "radial-gradient(circle at 45% 35%, #f1c9b4, #b77d68 65%, #6f403a)" }} />
      <div style={{ position: "absolute", left: 30, top: 5, width: 105, height: 62, borderRadius: "50% 50% 40% 40%", background: "#30211f" }} />
      <div style={{ position: "absolute", left: 58, top: 135, width: 66, height: 80, background: "#f3eee9" }} />
    </div>
  </div>
);

const PurpleDeck: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #521460, #2c0d41)", padding: 27, color: "#fbf7ff" }}>
    <div style={{ fontSize: 39, fontWeight: 720, lineHeight: 0.89, letterSpacing: "-0.05em" }}>
      Pitch
      <br />
      Deck
    </div>
    <div style={{ position: "absolute", left: 28, bottom: 22, fontSize: 8, opacity: 0.48, letterSpacing: "0.12em" }}>
      PRODUCT VISION / 2026
    </div>
  </div>
);

const SocialReport: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(150deg, #1f9156, #0b613e)", color: "white", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 26, top: 20, fontSize: 9, opacity: 0.68 }}>PRESENTON</div>
    <div style={{ position: "absolute", right: 25, top: 20, fontSize: 8, opacity: 0.46 }}>JANUARY 2026</div>
    <div style={{ position: "absolute", left: 50, top: 86, right: 50, textAlign: "center", fontSize: 35, lineHeight: 1.02, fontWeight: 550, letterSpacing: "-0.035em" }}>
      Social Media
      <br />
      Marketing Report
    </div>
    <div style={{ position: "absolute", left: 35, right: 35, bottom: -48, height: 150, background: "repeating-linear-gradient(70deg, transparent 0 16px, rgba(148,234,198,0.28) 17px 35px, transparent 36px 54px)", transform: "perspective(260px) rotateX(54deg)", transformOrigin: "center bottom" }} />
  </div>
);

const PowerPoint: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(140deg, #2431b5, #20298b)", display: "grid", placeItems: "center", color: "#f6f4ff" }}>
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 9, letterSpacing: "0.13em", opacity: 0.6 }}>COMPANY NAME</div>
      <div style={{ marginTop: 16, fontFamily: "Georgia, serif", fontSize: 30 }}>PowerPoint Template</div>
    </div>
  </div>
);

const SocialSimple: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "#f8f5ef", color: "#22262c", padding: 24 }}>
    <div style={{ fontSize: 7, letterSpacing: "0.16em", opacity: 0.48 }}>PRESENTON</div>
    <div style={{ marginTop: 32, fontSize: 25, lineHeight: 1, fontWeight: 600, letterSpacing: "-0.045em" }}>
      SOCIAL MEDIA
      <br />
      MARKETING
      <br />
      REPORT
    </div>
    <div style={{ position: "absolute", left: 24, bottom: 18, fontSize: 8, opacity: 0.5 }}>JANUARY — DECEMBER</div>
  </div>
);

export const SlideDeck: React.FC = () => {
  const frame = useCurrentFrame();
  const stageEnter = reveal(frame, 0, 18);
  const exit = progress(frame, 83, 96);
  const flash = range(frame, 0, 6, [1, 0], Easing.out(Easing.quad));

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 54%, rgba(30,41,133,0.17), transparent 53%)",
          opacity: stageEnter * (1 - exit),
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1800,
          opacity: 1 - exit,
          filter: `blur(${exit * 12}px)`,
          transform: `scale(${1 + exit * 0.12})`,
        }}
      >
        <SlideCard left={565} top={275} width={880} height={560} enter={4} zIndex={8} depth={0.3}>
          <AnnualReport />
        </SlideCard>
        <SlideCard left={265} top={90} width={315} height={175} rotate={-2} enter={8} zIndex={3} depth={1.5}>
          <QuoteCard />
        </SlideCard>
        <SlideCard left={1065} top={78} width={280} height={178} rotate={2} enter={15} zIndex={2} depth={1.8}>
          <PitchDeckTeal />
        </SlideCard>
        <SlideCard left={1530} top={172} width={310} height={180} rotate={4} enter={11} zIndex={3} depth={1.4}>
          <AboutMyself />
        </SlideCard>
        <SlideCard left={140} top={390} width={330} height={218} rotate={-3} enter={6} zIndex={4} depth={1.3}>
          <CompanyReport />
        </SlideCard>
        <SlideCard left={210} top={728} width={280} height={166} rotate={-4} enter={12} zIndex={3} depth={1.8}>
          <PurpleDeck />
        </SlideCard>
        <SlideCard left={735} top={828} width={425} height={250} rotate={1} enter={18} zIndex={2} depth={1.5}>
          <SocialReport />
        </SlideCard>
        <SlideCard left={1680} top={482} width={330} height={225} rotate={5} enter={17} zIndex={2} depth={2.2}>
          <PowerPoint />
        </SlideCard>
        <SlideCard left={310} top={947} width={280} height={196} rotate={-2} enter={21} zIndex={1} depth={2}>
          <SocialSimple />
        </SlideCard>
      </div>
      <AbsoluteFill
        style={{
          background: "rgba(255,255,255,0.86)",
          opacity: flash,
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};
