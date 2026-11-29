import * as React from "react";

import { cn } from "@/lib/utils";

function SkipLink({
  targetId = "main",
  children = "Skip to content",
  className,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & {
  targetId?: string;
}) {
  return (
    <a
      data-slot="skip-link"
      href={`#${targetId}`}
      className={cn(
        "sr-only outline-none",
        "focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50",
        className,
      )}
      {...props}
    >
      {/* The pill is the inner box: `sr-only` / `not-sr-only` reset the
          anchor's padding, so the optical padding cannot live on it. The
          focus ring follows the pill's real radius. */}
      <span className="optical optical-md optical-rounded type-nav flex bg-card text-foreground shadow-lg in-focus-visible:outline-2 in-focus-visible:outline-solid in-focus-visible:outline-offset-2 in-focus-visible:outline-ring">
        {children}
      </span>
    </a>
  );
}

export { SkipLink };
