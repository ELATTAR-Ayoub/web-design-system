import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Queue,
  QueueItem,
  QueueItemAction,
  QueueItemActions,
  QueueItemContent,
  QueueItemDescription,
  QueueItemFile,
  QueueItemIndicator,
  QueueList,
  QueueSection,
  QueueSectionContent,
  QueueSectionLabel,
  QueueSectionTrigger,
} from "@/components/ai-elements/queue";

describe("Queue", () => {
  it("renders items, completed styling and a working action", async () => {
    const onRemove = vi.fn();
    const { container } = render(
      <Queue>
        <QueueSection>
          <QueueSectionTrigger>
            <QueueSectionLabel count={2} label="Todos" />
          </QueueSectionTrigger>
          <QueueSectionContent>
            <QueueList>
              <QueueItem>
                <div>
                  <QueueItemIndicator />
                  <QueueItemContent>Open item</QueueItemContent>
                  <QueueItemActions>
                    <QueueItemAction aria-label="Remove" onClick={onRemove} />
                  </QueueItemActions>
                </div>
                <QueueItemDescription>desc</QueueItemDescription>
                <QueueItemFile>file.txt</QueueItemFile>
              </QueueItem>
              <QueueItem>
                <QueueItemIndicator completed />
                <QueueItemContent completed>Done item</QueueItemContent>
                <QueueItemDescription completed>old</QueueItemDescription>
              </QueueItem>
            </QueueList>
          </QueueSectionContent>
        </QueueSection>
      </Queue>,
    );
    // Space and fill: the queue is a muted surface, no border and no shadow.
    expect(container.firstChild).toHaveClass("bg-muted", "rounded-2xl");
    expect(container.firstChild).not.toHaveClass("shadow-sm");
    expect(screen.getByText("2 Todos")).toBeInTheDocument();
    expect(screen.getByText("Open item")).toHaveClass("text-foreground");
    expect(screen.getByText("Done item")).toHaveClass("line-through");
    expect(screen.getByText("desc")).toHaveClass("type-small");
    expect(screen.getByText("file.txt")).toHaveClass("max-w-20");
    const action = screen.getByLabelText("Remove");
    // nested control: drawn at icon-xs in a line-tall slot (no negative margin),
    // a 44px-tall hit area from `hit-area`; always visible, never hover-only
    expect(action).toHaveAttribute("data-size", "icon-xs");
    expect(action).toHaveClass("hit-area");
    expect(action.className).not.toMatch(/-my-/);
    expect(action.parentElement).toHaveClass("h-(--lh)");
    expect(action).not.toHaveClass("opacity-0");
    expect(action.className).not.toContain("size-target-min");
    await userEvent.setup().click(action);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
  it("section collapses from its trigger", async () => {
    render(
      <QueueSection>
        <QueueSectionTrigger>Toggle</QueueSectionTrigger>
        <QueueSectionContent>body</QueueSectionContent>
      </QueueSection>,
    );
    const t = screen.getByRole("button", { name: "Toggle" });
    expect(t).toHaveClass("type-nav");
    expect(t).toHaveAttribute("data-state", "open");
    await userEvent.setup().click(t);
    expect(t).toHaveAttribute("data-state", "closed");
  });
});
