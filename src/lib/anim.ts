import { Easing, interpolate, spring } from "remotion";
import { clamp } from "../theme";

export const progress = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });

export const linearProgress = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], clamp);

export const range = (
  frame: number,
  start: number,
  end: number,
  output: readonly [number, number],
  easing: (value: number) => number = Easing.linear,
) =>
  interpolate(frame, [start, end], output, {
    ...clamp,
    easing,
  });

export const reveal = (frame: number, start: number, duration = 24) =>
  spring({
    frame: frame - start,
    fps: 30,
    durationInFrames: duration,
    config: { damping: 18, mass: 0.8, stiffness: 120 },
  });

export const pop = (frame: number, start: number, duration = 18) =>
  spring({
    frame: frame - start,
    fps: 30,
    durationInFrames: duration,
    config: { damping: 12, mass: 0.6, stiffness: 180 },
  });

export const fadeWindow = (
  frame: number,
  start: number,
  end: number,
  fadeIn = 8,
  fadeOut = 8,
) =>
  Math.min(
    progress(frame, start, start + fadeIn),
    1 - progress(frame, end - fadeOut, end),
  );

export const typed = (text: string, frame: number, start: number, speed = 0.9) => {
  const count = Math.max(0, Math.min(text.length, Math.floor((frame - start) * speed)));
  return text.slice(0, count);
};

export const glitchX = (frame: number, strength = 1) =>
  Math.sin(frame * 5.37) * 23 * strength +
  Math.sin(frame * 13.11) * 11 * strength +
  Math.sin(frame * 2.73) * 7 * strength;
