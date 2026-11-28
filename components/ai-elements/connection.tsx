import type { ConnectionLineComponent } from "@xyflow/react";

const HALF = 0.5;

export const Connection: ConnectionLineComponent = ({
  fromX,
  fromY,
  toX,
  toY,
}) => (
  <g>
    <path
      className="animated"
      d={`M${fromX},${fromY} C ${fromX + (toX - fromX) * HALF},${fromY} ${fromX + (toX - fromX) * HALF},${toY} ${toX},${toY}`}
      fill="none"
      stroke="var(--color-action-ink)"
      strokeWidth={2}
    />
    {/* Vendored change: the hardcoded `#fff` endpoint fill is replaced with `var(--color-action-ink)`. */}
    <circle
      cx={toX}
      cy={toY}
      fill="var(--color-action-ink)"
      r={4}
      stroke="var(--color-background)"
      strokeWidth={2}
    />
  </g>
);
