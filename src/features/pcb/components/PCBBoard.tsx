/** Renders non-interactive substrate, connector, and structural board detail. */
export function PCBBoard() {
  return (
    <>
      <rect
        className="fill-pcb-green/20 stroke-border"
        height="96"
        rx="5"
        width="96"
        x="2"
        y="2"
      />
      <rect
        className="fill-panel stroke-border"
        height="18"
        rx="2"
        width="18"
        x="47"
        y="39"
      />
      <rect
        className="fill-surface-alt stroke-border"
        height="10"
        rx="1"
        width="10"
        x="9"
        y="71"
      />
      <rect
        className="fill-surface-alt stroke-border"
        height="10"
        rx="1"
        width="10"
        x="81"
        y="14"
      />
      <path
        className="stroke-border"
        d="M8 12H28M72 87H91M70 13H91M8 87H26"
        fill="none"
        strokeWidth="0.45"
      />
    </>
  );
}
