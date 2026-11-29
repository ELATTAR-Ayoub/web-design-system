"use client";

import * as React from "react";
import { AlertCircleIcon, ArchiveIcon, MoreHorizontalIcon, PlusIcon, RotateCcwIcon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";

import type { ConversationSummary } from "@/components/agent/core/conversations";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import { TooltipProvider } from "@/components/ui/tooltip";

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
  /** The list could not be fetched: what went wrong, in words for the reader. */
  error?: React.ReactNode;
  /** Offered beside `error` as "Try again". */
  onRetry?: () => void;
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

/** Where keyboard focus lands once a menu or the delete dialog closes: a
 *  conversation row, a row's actions button, or New chat. */
type FocusTarget = { kind: "row" | "actions"; id: string } | { kind: "new" };

export function groupHistory(items: ConversationSummary[], now: number) {
  const sorted = [...items].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return BUCKETS.map((label) => ({
    label,
    items: sorted.filter((i) => historyBucket(i.updatedAt, now) === label),
  })).filter((g) => g.items.length > 0);
}

export const WorkspaceHistory = React.memo(function WorkspaceHistory({
  items,
  activeId,
  onOpen,
  onNew,
  onArchive,
  onDelete,
  onRestore,
  now,
  loading = false,
  error,
  onRetry,
}: WorkspaceHistoryProps) {
  // Read once per mount so server and client group identically.
  const [mountedAt] = React.useState(() => Date.now());
  const groupedAt = now ?? mountedAt;
  const groups = React.useMemo(() => groupHistory(items, groupedAt), [items, groupedAt]);
  const [pendingDelete, setPendingDelete] = React.useState<ConversationSummary | null>(null);

  /* Focus never falls to the page: after Archive or Delete it moves to the
     next conversation (the previous one at the end, New chat when none is
     left); after a cancelled delete it returns to that row's actions. */
  const listRef = React.useRef<HTMLDivElement>(null);
  const newRef = React.useRef<HTMLButtonElement>(null);
  const returnTo = React.useRef<FocusTarget | null>(null);

  const neighbour = (id: string): FocusTarget => {
    const order = groups.flatMap((g) => g.items.map((i) => i.id));
    const at = order.indexOf(id);
    const next = order[at + 1] ?? order[at - 1];
    return next ? { kind: "row", id: next } : { kind: "new" };
  };

  const restoreFocus = (event: Event) => {
    const target = returnTo.current;
    if (!target) return;
    returnTo.current = null;
    event.preventDefault();
    const key = target.kind === "row" ? "conversationId" : target.kind === "actions" ? "conversationActions" : null;
    const found =
      key && "id" in target
        ? Array.from(
            listRef.current?.querySelectorAll<HTMLElement>("[data-conversation-id],[data-conversation-actions]") ?? [],
          ).find((el) => el.dataset[key] === target.id)
        : undefined;
    (found ?? newRef.current ?? listRef.current)?.focus();
  };

  /* The dialog opened from a menu item that is gone by the time it closes, so
     a cancel would drop focus too: send it back to the row's actions. */
  const deleting = React.useRef<string | null>(null);
  const restoreAfterDialog = (event: Event) => {
    if (!returnTo.current && deleting.current) returnTo.current = { kind: "actions", id: deleting.current };
    deleting.current = null;
    restoreFocus(event);
  };

  const askDelete = (item: ConversationSummary) => {
    deleting.current = item.id;
    setPendingDelete(item);
  };

  const remove = (item: ConversationSummary) => {
    returnTo.current = neighbour(item.id);
    onDelete?.(item.id);
    toast("Conversation deleted", {
      description: item.title,
      action: onRestore ? { label: "Undo", onClick: () => onRestore(item) } : undefined,
    });
  };

  const archive = (item: ConversationSummary) => {
    returnTo.current = neighbour(item.id);
    onArchive?.(item.id);
    toast("Conversation archived", { description: item.title });
  };

  return (
    <>
      <SidebarHeader>
        {onNew ? (
          <Button ref={newRef} variant="outline" className="w-full justify-start" onClick={onNew}>
            <Icon icon={PlusIcon} size="sm" tone="inherit" aria-hidden />
            New chat
          </Button>
        ) : null}
      </SidebarHeader>
      <SidebarContent ref={listRef} tabIndex={-1} className="outline-none">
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
        ) : error ? (
          // An optical row in the group's inset: the mark on the first line,
          // the retry under the words.
          <SidebarGroup>
            <div role="alert" className="optical-row optical-md type-small rounded-md text-muted-foreground">
              <Icon icon={AlertCircleIcon} size="sm" tone="error" aria-hidden />
              <div className="flex min-w-0 flex-col items-start gap-2">
                <p>{error}</p>
                {onRetry ? (
                  <Button size="sm" variant="outline" onClick={onRetry}>
                    <Icon icon={RotateCcwIcon} size="sm" tone="inherit" aria-hidden />
                    Try again
                  </Button>
                ) : null}
              </div>
            </div>
          </SidebarGroup>
        ) : groups.length === 0 ? (
          // In the group's inset on the row box, so the words start where a
          // conversation's title would.
          <SidebarGroup>
            <p className="optical optical-md type-small text-muted-foreground">No conversations yet.</p>
          </SidebarGroup>
        ) : (
          groups.map((group) => (
            <SidebarGroup key={group.label} aria-label={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        data-conversation-id={item.id}
                        isActive={item.id === activeId}
                        onClick={() => onOpen(item.id)}
                      >
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                      {onArchive || onDelete ? (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            {/* `destructive`: the menu holds Archive and Delete,
                                so it is always visible at low emphasis, never
                                behind hover (reel 03). */}
                            <SidebarMenuAction
                              destructive
                              data-conversation-actions={item.id}
                              aria-label={`Actions for ${item.title}`}
                            >
                              <Icon icon={MoreHorizontalIcon} size="sm" tone="inherit" aria-hidden />
                            </SidebarMenuAction>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" onCloseAutoFocus={restoreFocus}>
                            {onArchive ? (
                              <DropdownMenuItem onSelect={() => archive(item)}>
                                <Icon icon={ArchiveIcon} size="sm" tone="inherit" aria-hidden />
                                Archive
                              </DropdownMenuItem>
                            ) : null}
                            {onDelete ? (
                              <DropdownMenuItem variant="destructive" onSelect={() => askDelete(item)}>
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
      {/* AlertDialogConfirm's parts, so the dialog can hand focus back
          (`onCloseAutoFocus`) instead of dropping it on the page. */}
      <AlertDialog open={pendingDelete !== null} onOpenChange={(open) => !open && setPendingDelete(null)}>
        <AlertDialogContent onCloseAutoFocus={restoreAfterDialog}>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this conversation?</AlertDialogTitle>
            {pendingDelete?.title ? <AlertDialogDescription>{pendingDelete.title}</AlertDialogDescription> : null}
          </AlertDialogHeader>
          <TooltipProvider>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => pendingDelete && remove(pendingDelete)}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </TooltipProvider>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
});
