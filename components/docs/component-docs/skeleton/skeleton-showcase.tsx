"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Row } from "@/components/ds/kit";

export function SkeletonShowcase() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="w-full max-w-72 space-y-4">
      <div
        aria-busy={!loaded}
        className="rounded-lg bg-muted p-4"
      >
        {loaded ? (
          <div className="anim-enter">
            <div className="mb-4 h-32 w-full rounded-lg bg-background" />
            <p className="type-small text-muted-foreground">Eclipse Vault · #044</p>
            <p className="type-h4 mt-1 text-foreground">Voidwing Ascendant</p>
            <Badge variant="premium" className="mt-4">
              Legendary
            </Badge>
          </div>
        ) : (
          <div className="anim-enter">
            {/* The loaded card's footprint, line for line: each text bar
                sits in a line box of the role it stands in for, and the
                badge keeps its 22px pill, so loading lands without a jump. */}
            <Skeleton className="mb-4 h-32 w-full" />
            <p className="type-small">
              <Skeleton as="span" className="w-24">&nbsp;</Skeleton>
            </p>
            <p className="type-h4 mt-1">
              <Skeleton as="span" className="w-40">&nbsp;</Skeleton>
            </p>
            <Skeleton className="mt-4 h-5.5 w-20 rounded-full" />
          </div>
        )}
      </div>
      <Row className="justify-center gap-3">
        <Button variant="outline" size="sm" onClick={() => setLoaded(true)}>
          Load
        </Button>
        <Button variant="outline" size="sm" onClick={() => setLoaded(false)}>
          Reset
        </Button>
      </Row>
    </div>
  );
}
