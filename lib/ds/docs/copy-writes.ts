/* Clipboard stand-ins for docs specimens. A copy button that takes `write`
   (hooks/use-copy-to-clipboard) runs its whole copied / failed cycle against
   these, so a page can show both outcomes live whatever the reader's browser
   allows, without touching their clipboard. Module constants: stable across
   renders, so the hook's callback never changes identity. */

/** Resolves: the button shows its copied state. */
export const WRITE_SUCCEEDS = (): Promise<void> => Promise.resolve();

/** Rejects, as a blocked clipboard does: the button shows its failed state. */
export const WRITE_FAILS = (): Promise<void> =>
  Promise.reject(new Error("The clipboard refused the write."));
