const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function IconOk() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" style={{ verticalAlign: -2 }} {...stroke}>
      <path d="M3 8.5l3.2 3.2L13 4.5" />
    </svg>
  );
}

export function IconNo() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" style={{ verticalAlign: -2 }} {...stroke}>
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

export function IconSoundOn() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" style={{ verticalAlign: -2 }} {...stroke}>
      <path d="M4 9v6h4l5 4V5L8 9H4z" />
      <path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" />
    </svg>
  );
}

export function IconSoundOff() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" style={{ verticalAlign: -2 }} {...stroke}>
      <path d="M4 9v6h4l5 4V5L8 9H4z" />
      <path d="M17 9l5 6M22 9l-5 6" />
    </svg>
  );
}
