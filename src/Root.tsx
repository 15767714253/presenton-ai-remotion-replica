import { Composition } from "remotion";
import { PresentonReplica, VIDEO } from "./Composition";

export const RemotionRoot: React.FC = () => (
  <Composition
    id={VIDEO.id}
    component={PresentonReplica}
    durationInFrames={VIDEO.durationInFrames}
    fps={VIDEO.fps}
    width={VIDEO.width}
    height={VIDEO.height}
  />
);
