import type { LucideIcon } from "lucide-react";
import {
  Bell,
  Layers,
  Receipt,
  Settings,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";

import { Sidebar, SidebarProvider } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export function PartStage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar
        collapsible="none"
        className={cn(
          "overflow-hidden rounded-xl",
          className,
        )}
      >
        {children}
      </Sidebar>
    </SidebarProvider>
  );
}

export function ContextStage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <SidebarProvider className={cn("min-h-0 w-auto", className)}>
      {children}
    </SidebarProvider>
  );
}

export function ShellStage({
  children,
  defaultOpen = true,
  className,
}: {
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        // The panel is `fixed` to the page by default; inside a stage it is
        // held to the stage instead, so no transform hack is needed.
        "relative isolate h-96 overflow-hidden rounded-xl bg-muted",
        "[&_[data-slot=sidebar-container]]:absolute [&_[data-slot=sidebar-container]]:h-full",
        className,
      )}
    >
      <SidebarProvider defaultOpen={defaultOpen} className="h-full min-h-0">
        {children}
      </SidebarProvider>
    </div>
  );
}

export const NAV: { label: string; icon: LucideIcon; count: string | null }[] = [
  { label: "All cards", icon: Layers, count: "1,284" },
  { label: "Favourites", icon: Star, count: "37" },
  { label: "New this week", icon: Sparkles, count: null },
  { label: "Wallet", icon: Wallet, count: null },
];

export const ACCOUNT = {
  name: "Ayoub Elattar",
  email: "ayoub@eclipsevault.example",
};

export const FOOT_NAV: { label: string; icon: LucideIcon }[] = [
  { label: "Orders", icon: Receipt },
  { label: "Alerts", icon: Bell },
  { label: "Settings", icon: Settings },
];
