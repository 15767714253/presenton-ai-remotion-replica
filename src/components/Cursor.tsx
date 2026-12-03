export const Cursor: React.FC<{
  x: number;
  y: number;
  scale?: number;
  click?: number;
  style?: React.CSSProperties;
}> = ({ x, y, scale = 1, click = 0, style }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 30,
      height: 42,
      transform: `translate(-5px, -2px) scale(${scale * (1 - click * 0.1)})`,
      filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.55))",
      zIndex: 50,
      ...style,
    }}
  >
    <svg width="30" height="42" viewBox="0 0 30 42" fill="none">
      <path
        d="M3.2 2.8L24.4 21.3L14.6 22.6L9.9 32.8L3.2 2.8Z"
        fill="#fff"
        stroke="#171719"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);
