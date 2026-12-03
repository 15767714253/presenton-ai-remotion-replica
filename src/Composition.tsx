import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Background } from "./components/Background";
import { BrandReveal } from "./scenes/BrandReveal";
import { EndCard } from "./scenes/EndCard";
import { ExportFiles, HighFidelity } from "./scenes/Exports";
import { Intro } from "./scenes/Intro";
import { LocalRun } from "./scenes/LocalRun";
import { ModelOrbit } from "./scenes/ModelOrbit";
import { Prompt } from "./scenes/Prompt";
import { Providers } from "./scenes/Providers";
import { SlideDeck } from "./scenes/SlideDeck";
import "./global.css";

const SCENES = [
  { from: 0, duration: 105, Component: Intro },
  { from: 105, duration: 67, Component: BrandReveal },
  { from: 172, duration: 122, Component: Prompt },
  { from: 294, duration: 96, Component: SlideDeck },
  { from: 390, duration: 135, Component: LocalRun },
  { from: 525, duration: 90, Component: Providers },
  { from: 615, duration: 120, Component: ModelOrbit },
  { from: 735, duration: 66, Component: HighFidelity },
  { from: 801, duration: 129, Component: ExportFiles },
  { from: 930, duration: 124, Component: EndCard },
] as const;

export const PresentonReplica: React.FC = () => (
  <AbsoluteFill className="stage">
    <Background />
    {SCENES.map(({ from, duration, Component }) => (
      <Sequence key={from} from={from} durationInFrames={duration}>
        <Component />
      </Sequence>
    ))}
    <Audio src={staticFile("audio/soundtrack.mp3")} volume={0.86} />
  </AbsoluteFill>
);

export const VIDEO = {
  id: "PresentonAI",
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 1054,
} as const;
