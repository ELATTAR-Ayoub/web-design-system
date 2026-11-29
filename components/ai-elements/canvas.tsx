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
  const { resolvedTheme, themes } = useTheme();
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  // Vendored change: React Flow can only know the theme in the browser, and
  // any mode it renders on the server ("light" for "system") tags the root
  // with a class our tokens key off — a hydration mismatch and a light flash
  // inside a dark page. An interactive graph gains nothing from the server,
  // so until hydrated (and the theme resolved) the frame holds its place with
  // the same muted ground, then the graph mounts with the real mode.
  // With no theme provider above it (an embed, a test) there is nothing to
  // wait for: the graph mounts in light.
  const mode = resolvedTheme === "dark" ? "dark" : "light";
  const themePending = themes.length > 0 && resolvedTheme !== "light" && resolvedTheme !== "dark";
  if (!hydrated || themePending) {
    return (
      <div
        aria-busy
        className={cn("xy-tokens size-full bg-muted", className)}
        data-slot="canvas-placeholder"
      />
    );
  }
  return (
    <ReactFlow
      // Keyed so the graph remounts if the theme changes.
      key={mode}
      colorMode={mode}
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
