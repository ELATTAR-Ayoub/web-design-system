"use client";

import dynamic from "next/dynamic";

/* The kit's `CommandBlock` export, kept for the pages that still import it
   from `@/components/ds/kit`. It loads the highlighter on demand, so the light
   kit never bundles react-syntax-highlighter. New code imports `CommandBlock`
   from `@/components/ds/code-block` directly. */

/** The block's footprint while the highlighter loads: the ink box with one
 *  code line, so nothing jumps when it lands. */
function CommandBlockLoading() {
  return (
    <div aria-busy="true" className="rounded-xl bg-ink p-5">
      <div className="type-code h-(--lh)" />
    </div>
  );
}

export const LazyCommandBlock = dynamic(
  () => import("@/components/ds/code-block").then((m) => m.CommandBlock),
  { loading: CommandBlockLoading },
);
