"use client";

import * as React from "react";

/**
 * Hands keyboard focus back to the control that opened an inline editor.
 *
 * An inline edit (a message, a plan step) swaps its Edit button for a field;
 * Save, Cancel or Escape swaps it back, and the field that had focus is gone,
 * so focus would fall to the page. Put the returned ref on the Edit button:
 * when `active` goes from true to false the button takes focus again.
 */
export function useReturnFocus<T extends HTMLElement = HTMLButtonElement>(active: boolean) {
  const ref = React.useRef<T>(null);
  const was = React.useRef(active);
  React.useEffect(() => {
    if (was.current && !active) ref.current?.focus();
    was.current = active;
  }, [active]);
  return ref;
}
