"use client";

import * as React from "react";
import { ArchiveIcon, MoreHorizontalIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";

import type { ConversationSummary } from "@/components/agent/core/conversations";
import { AlertDialogConfirm } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon } from "@/components/ui/icon";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
} from "@/components/ui/sidebar";

export type WorkspaceHistoryProps = {
  items: ConversationSummary[];
  activeId?: string;
  onOpen: (id: string) => void;
  onNew?: () => void;
  onArchive?: (id: string) => void;
  onDelete?: (id: string) => void;
  onRestore?: (item: ConversationSummary) => void;
  now?: number;
  /** The list is still being fetched: draw skeleton rows at the rows' footprint. */
  loading?: boolean;
};

const SKELETON_ROWS = 5;

export type HistoryBucket = "Today" | "Yesterday" | "Previous 7 days" | "Older";

const BUCKETS: HistoryBucket[] = ["Today", "Yesterday", "Previous 7 days", "Older"];

function startOfDay(ms: number): number {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function historyBucket(updatedAt: string, now: number): HistoryBucket {
  const t = new Date(updatedAt).getTime();
  const today = startOfDay(now);
  const day = 24 * 60 * 60 * 1000;
  if (Number.isNaN(t) || t >= today) return "Today";
  if (t >= today - day) return "Yesterday";
  if (t >= today - 7 * day) return "Previous 7 days";
  return "Older";
}

export function groupHistory(items: ConversationSummary[], now: number) {
  const sorted = [...items].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return BUCKETS.map((label) => ({
    label,
    items: sorted.filter((i) => historyBucket(i.updatedAt, now) === label),
  })).filter((g) => g.items.length > 0);
}

export function WorkspaceHistory({
  items,
  activeId,
  onOpen,
  onNew,
  onArchive,
  onDelete,
  onRestore,
  now,
  loading = false,
}: WorkspaceHistoryProps) {
  // Read once per mount so server and client group identically.
  const [mountedAt] = React.useState(() => Date.now());
  const groups = groupHistory(items, now ?? mountedAt);
  const [pendingDelete, setPendingDelete] = React.useState<ConversationSummary | null>(null);

  const remove = (item: ConversationSummary) => {
    onDelete?.(item.id);
    toast("Conversation deleted", {
      description: item.title,
      action: onRestore ? { label: "Undo", onClick: () => onRestore(item) } : undefined,
    });
  };

  const archive = (item: ConversationSummary) => {
    onArchive?.(item.id);
    toast("Conversation archived", { description: item.title });
  };

  return (
    <>
      <SidebarHeader>
        {onNew ? (
          <Button variant="outline" className="w-full justify-start" onClick={onNew}>
            <Icon icon={PlusIcon} size="sm" tone="inherit" aria-hidden />
            New chat
          </Button>
        ) : null}
      </SidebarHeader>
      <SidebarContent>
        {loading ? (
          <SidebarGroup aria-busy="true" aria-label="Loading conversations">
            <SidebarMenu>
              {Array.from({ length: SKELETON_ROWS }, (_, i) => (
                <SidebarMenuItem key={i}>
                  <SidebarMenuSkeleton />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ) : groups.length === 0 ? (
          <p className="type-small px-6 py-4 text-muted-foreground">No conversations yet.</p>
        ) : (
          groups.map((group) => (
            <SidebarGroup key={group.label} aria-label={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton isActive={item.id === activeId} onClick={() => onOpen(item.id)}>
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                      {onArchive || onDelete ? (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <SidebarMenuAction showOnHover aria-label={`Actions for ${item.title}`}>
                              <Icon icon={MoreHorizontalIcon} size="sm" tone="inherit" aria-hidden />
                            </SidebarMenuAction>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {onArchive ? (
                              <DropdownMenuItem onSelect={() => archive(item)}>
                                <Icon icon={ArchiveIcon} size="sm" tone="inherit" aria-hidden />
                                Archive
                              </DropdownMenuItem>
                            ) : null}
                            {onDelete ? (
                              <DropdownMenuItem variant="destructive" onSelect={() => setPendingDelete(item)}>
                                <Icon icon={Trash2Icon} size="sm" tone="inherit" aria-hidden />
                                Delete
                              </DropdownMenuItem>
                            ) : null}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      ) : null}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))
        )}
      </SidebarContent>
      <AlertDialogConfirm
        description={pendingDelete?.title}
        onConfirm={() => pendingDelete && remove(pendingDelete)}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        open={pendingDelete !== null}
        title="Delete this conversation?"
      />
    </>
  );
}
