export const COLORS = {
  ink: "#010102",
  panel: "#111113",
  panelSoft: "#171719",
  line: "#48484c",
  white: "#f7f7f8",
  muted: "#a7a7ac",
  purple: "#7d2af3",
  purpleSoft: "#a855f7",
  cyan: "#18e8fd",
  midnight: "#06184d",
};

export const FONT_FAMILY =
  '"Inter Variable", "Inter", "SF Pro Display", "Segoe UI", sans-serif';

export const GRADIENT = `linear-gradient(100deg, ${COLORS.cyan} 0%, #59ddfa 33%, #7b8df8 66%, ${COLORS.purpleSoft} 100%)`;

export const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
