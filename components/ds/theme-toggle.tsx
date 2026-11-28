"use client";

import { useSyncExternalStore } from "react";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { Icon } from "@/components/ui/icon";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const OPTIONS = [
  { value: "light", label: "Light", glyph: SunIcon },
  { value: "system", label: "System", glyph: MonitorIcon },
  { value: "dark", label: "Dark", glyph: MoonIcon },
] as const;

const NEVER_CHANGES = () => () => {};
const ON_CLIENT = () => true;
const ON_SERVER = () => false;

// The system's segmented control (a single-choice ToggleGroup: a radiogroup
// with roving focus and arrow keys). Each segment holds nothing but a glyph,
// so the optical box comes out square and the travelling thumb is that
// square; the track is concentric with it.
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  // The stored theme is only known on the client: nothing is checked until then.
  const mounted = useSyncExternalStore(NEVER_CHANGES, ON_CLIENT, ON_SERVER);

  return (
    <ToggleGroup
      type="single"
      aria-label="Colour theme"
      aria-busy={!mounted || undefined}
      value={mounted ? (theme ?? "") : ""}
      // A single ToggleGroup can be emptied by clicking the checked segment;
      // a theme cannot be "none", so that click keeps the current one.
      onValueChange={(value) => value && setTheme(value)}
      className={className}
    >
      {OPTIONS.map(({ value, label, glyph }) => (
        <ToggleGroupItem key={value} value={value} aria-label={label} title={label}>
          <Icon icon={glyph} size="sm" tone="inherit" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
