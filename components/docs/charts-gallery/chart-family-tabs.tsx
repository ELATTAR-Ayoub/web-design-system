"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Family = { id: string; title: string };

export function ChartFamilyTabs({
  selected,
  families,
}: {
  selected: string;
  families: readonly Family[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    // Loading: the group dims in place while the next family renders, so the
    // state is visible and nothing shifts.
    <div aria-busy={pending} className="transition-opacity duration-fast ease-enter aria-busy:opacity-60">
      <div className="max-w-full overflow-x-auto pb-2 scrollbar-thin">
        <ToggleGroup
          type="single"
          value={selected}
          onValueChange={(next) => {
            if (!next) return;
            startTransition(() => {
              router.replace(`?family=${encodeURIComponent(next)}`, { scroll: false });
            });
          }}
          aria-label="Chart family"
        >
          {families.map((family) => (
            <ToggleGroupItem key={family.id} value={family.id}>
              {family.title}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <span className="sr-only" role="status">
        {pending ? "Loading chart family" : ""}
      </span>
    </div>
  );
}
