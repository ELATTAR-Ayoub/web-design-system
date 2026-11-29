"use client";

import { ChevronDown } from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/* The one live piece of the optical-utilities list: a disclosure row has to
   open to show its chevron turn. The Radix trigger sets `data-state`, which
   is all `disclosure-row` reads. */
export function DisclosureDemo({ quiet = false }: { quiet?: boolean }) {
  return (
    <Collapsible defaultOpen={!quiet} className="flex flex-col gap-2">
      <CollapsibleTrigger
        className={cn(
          "disclosure-row optical optical-sm type-small justify-between rounded-md",
          quiet ? "disclosure-row-quiet" : "bg-muted text-foreground",
        )}
      >
        {quiet ? "Thought for 4 seconds" : "Tool call: search"}
        <Icon icon={ChevronDown} data-disclosure-chevron />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="type-small text-muted-foreground">
          {quiet ? "Compared three sources before answering." : "Three results, ranked by date."}
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}
