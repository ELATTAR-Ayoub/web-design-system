import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Task, TaskContent, TaskItem, TaskItemFile, TaskTrigger } from "@/components/ai-elements/task";

describe("Task", () => {
  it("is open by default and collapses from its trigger", async () => {
    render(
      <Task>
        <TaskTrigger title="Searching" />
        <TaskContent>
          <TaskItem>
            Reading <TaskItemFile>a.ts</TaskItemFile>
          </TaskItem>
        </TaskContent>
      </Task>,
    );
    expect(screen.getByText("a.ts")).toBeVisible();
    const trigger = screen.getByText("Searching").closest("button") as HTMLElement;
    // The quiet disclosure row: small text on one optical size.
    expect(trigger).toHaveClass("type-small", "optical", "optical-sm");
    expect(trigger).toHaveAttribute("data-state", "open");
    await userEvent.setup().click(trigger);
    expect(trigger).toHaveAttribute("data-state", "closed");
  });
  it("a running task is busy and its title shimmers", () => {
    render(
      <Task>
        <TaskTrigger loading title="Searching" />
      </Task>,
    );
    const trigger = screen.getByRole("button");
    expect(trigger).toHaveAttribute("aria-busy", "true");
    expect(trigger).toHaveClass("disclosure-row", "disclosure-row-quiet");
    expect(screen.getByText("Searching")).toHaveClass("anim-shimmer-text");
  });
});
