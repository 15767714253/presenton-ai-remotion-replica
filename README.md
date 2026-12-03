# Presenton AI — Remotion Replica

![Preview](docs/preview.jpg)

A code-only, 35-second motion design replica built with
[Remotion](https://www.remotion.dev/). The piece recreates the pacing,
typography, gradient accents, and scene transitions of an AI presentation
product promo.

## About this project

This is an independent visual recreation made for motion-design study and
portfolio purposes. It is **not** affiliated with, endorsed by, or an official
asset of Presenton AI. The Presenton name and related marks belong to their
respective owners.

The original reference recording is **not** included in this repository. Every
frame is rendered from React and CSS in `src/`; no reference footage,
screenshots, or proprietary product UI assets are shipped here.

## Video specs

- Composition: `PresentonAI`
- Resolution: 1920 × 1080
- Frame rate: 30 fps
- Duration: 1054 frames (35.13 s)
- Audio: original synthesized soundtrack, committed as
  `public/audio/soundtrack.mp3`

## Scenes

| Start | Scene |
| --- | --- |
| 0.0 s | Typing intro |
| 3.5 s | Presenton brand reveal |
| 5.7 s | AI prompt card |
| 9.8 s | Slide deck convergence |
| 13.0 s | Local run / platform chips |
| 17.5 s | Connect your provider |
| 20.5 s | Model orbit |
| 24.5 s | High fidelity exports |
| 26.7 s | Export files |
| 31.0 s | Open source AI end card |

## Requirements

- Node.js `^20.19.0`, `^22.13.0`, or `>=24`
- npm
- A local Chrome/Chromium installation for rendering

## Install

```bash
npm ci
```

If you do not have a lockfile-friendly npm version, `npm install` also works.

## Preview

```bash
npm run dev
```

Open the Remotion Studio URL printed in the terminal and select the
`PresentonAI` composition.

## Render

```bash
npx remotion render PresentonAI out/presenton-ai.mp4
```

Render a single still:

```bash
npx remotion still PresentonAI out/still.png --frame=760
```

Run type-checking and linting:

```bash
npm run lint
```

## Project structure

```text
src/
  Composition.tsx      scene timeline and soundtrack
  Root.tsx             Remotion composition registration
  scenes/              ten animated scenes
  components/          shared background, button, cursor, and logo parts
  lib/anim.ts          easing and interpolation helpers
  theme.ts             palette, gradient, and type tokens
public/audio/          original soundtrack
scripts/               soundtrack generation script
docs/                  README preview image
```

## Soundtrack

The music is an original procedural composition generated with
`scripts/generate-soundtrack.py` (Python + NumPy). It is intentionally simple:
soft synth pads, a low pulse, and a handful of transition accents timed to the
edit. No commercial track is used.

## Rights and attribution

- Source code in this repository is provided as a demonstration of Remotion
  animation techniques.
- “Presenton”, “Presenton AI”, and any related branding remain the property of
  their respective owners.
- This repository does not grant any rights to third-party trademarks, product
  UI, or the original reference video.
