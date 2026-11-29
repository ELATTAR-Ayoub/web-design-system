"use client";

import type { ReactFlowProps } from "@xyflow/react";
import { Background, ReactFlow } from "@xyflow/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore, type ReactNode } from "react";

import "@xyflow/react/dist/style.css";

import { cn } from "@/lib/utils";

type CanvasProps = ReactFlowProps & {
  children?: ReactNode;
};

const deleteKeyCode = ["Backspace", "Delete"];

const subscribeNever = () => () => {};

// The canvas is flush in its frame, whose corner is 2xl (18): Panel and
// Controls sit 8 in from it and take the concentric 10.
export const Canvas = ({ children, className, ...props }: CanvasProps) => {
  // Vendored change: React Flow tags its root with its colour mode, and the default is "light" — the same class our theme tokens key off, so the graph turned light inside a dark page.
  const { resolvedTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  const colorMode =
    hydrated && (resolvedTheme === "light" || resolvedTheme === "dark") ? resolvedTheme : "system";
  return (
    <ReactFlow
      // Keyed so the graph remounts once hydrated with the real theme.
      key={colorMode}
      colorMode={colorMode}
      // Vendored change: `xy-tokens` puts xyflow's own colours on our roles.
      className={cn("xy-tokens", className)}
      deleteKeyCode={deleteKeyCode}
      fitView
      panOnDrag={false}
      panOnScroll
      selectionOnDrag={true}
      zoomOnDoubleClick={false}
      {...props}
    >
      {/* Vendored change: the ground is the reading system's dot grid on muted — 18px dots, nodes filled on top. */}
      <Background bgColor="var(--color-muted)" gap={18} size={1.5} />
      {children}
    </ReactFlow>
  );
};
