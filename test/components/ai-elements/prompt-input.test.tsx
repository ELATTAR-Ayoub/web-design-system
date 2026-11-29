/**
 * @covers ai-prompt-input
 *
 * Exercises the example composition (trimmed of demo data): text entry,
 * submit, the tools row, the tab list/label/item restyle, and the submit
 * button's four status icons.
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import {
  Attachment,
  AttachmentInfo,
  AttachmentRemove,
  Attachments,
} from "@/components/ai-elements/attachments";
import {
  PromptInput,
  PromptInputBody,
  PromptInputButton,
  PromptInputFooter,
  PromptInputHeader,
  PromptInputSelect,
  PromptInputSelectTrigger,
  PromptInputSubmit,
  PromptInputTabBody,
  PromptInputTabItem,
  PromptInputTabLabel,
  PromptInputTabsList,
  PromptInputTextarea,
  PromptInputTools,
  usePromptInputAttachments,
} from "@/components/ai-elements/prompt-input";
import { TooltipProvider } from "@/components/ui/tooltip";

const setup = () => userEvent.setup({ pointerEventsCheck: 0 });

describe("PromptInput", () => {
  it("submits the typed text and clears the field", async () => {
    const user = setup();
    const onSubmit = vi.fn();
    render(
      <TooltipProvider>
        <PromptInput onSubmit={onSubmit}>
          <PromptInputBody>
            <PromptInputTextarea />
          </PromptInputBody>
          <PromptInputFooter>
            <PromptInputTools>
              <PromptInputButton tooltip="Search">Search</PromptInputButton>
            </PromptInputTools>
            <PromptInputSubmit status="ready" />
          </PromptInputFooter>
        </PromptInput>
      </TooltipProvider>,
    );

    const textarea = screen.getByPlaceholderText("What would you like to know?");
    await user.type(textarea, "hello there");
    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ text: "hello there" }),
      expect.anything(),
    );
  });

  it("Enter submits, Shift+Enter does not", async () => {
    const user = setup();
    const onSubmit = vi.fn();
    render(
      <PromptInput onSubmit={onSubmit}>
        <PromptInputBody>
          <PromptInputTextarea />
        </PromptInputBody>
        <PromptInputFooter>
          <PromptInputTools />
          <PromptInputSubmit status="ready" />
        </PromptInputFooter>
      </PromptInput>,
    );

    const textarea = screen.getByPlaceholderText("What would you like to know?");
    await user.type(textarea, "line one");
    await user.keyboard("{Shift>}{Enter}{/Shift}");
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(textarea, "line two");
    await user.keyboard("{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  describe("PromptInputSubmit — every status renders its own affordance", () => {
    it("ready shows the send icon and label", () => {
      render(<PromptInputSubmit status="ready" />);
      expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
    });

    it("submitted shows a spinner and the Stop affordance", () => {
      render(<PromptInputSubmit onStop={vi.fn()} status="submitted" />);
      const stop = screen.getByRole("button", { name: "Stop" });
      expect(stop).toHaveAttribute("aria-busy", "true");
      expect(stop).not.toBeDisabled();
      expect(stop.querySelector("[data-slot=spinner]")).toHaveAttribute("data-optical-icon");
    });

    it("streaming clicking calls onStop instead of submitting", async () => {
      const user = setup();
      const onStop = vi.fn();
      render(<PromptInputSubmit onStop={onStop} status="streaming" />);
      await user.click(screen.getByRole("button", { name: "Stop" }));
      expect(onStop).toHaveBeenCalledTimes(1);
    });

    it("generating without onStop still submits, so it is not named Stop", () => {
      render(<PromptInputSubmit status="streaming" />);
      expect(screen.getByRole("button", { name: "Submit" })).toHaveAttribute("type", "submit");
    });

    it("error shows the submit affordance again", () => {
      render(<PromptInputSubmit status="error" />);
      expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
    });
  });

  it("tool buttons and submit are optical Buttons at a Button size (no padding overrides), the select trigger uses a type role", () => {
    render(
      <>
        <PromptInputButton>Tool</PromptInputButton>
        <PromptInputSubmit status="ready" />
        <PromptInputSelect>
          <PromptInputSelectTrigger>Model</PromptInputSelectTrigger>
        </PromptInputSelect>
      </>,
    );
    expect(screen.getByRole("button", { name: "Tool" })).toHaveAttribute("data-size", "icon-sm");
    expect(screen.getByRole("button", { name: "Submit" })).toHaveAttribute("data-size", "icon-sm");
    expect(screen.getByRole("button", { name: "Tool" }).className).not.toContain("size-target-min");
    for (const name of ["Tool", "Submit"]) {
      const b = screen.getByRole("button", { name });
      expect(b).toHaveClass("optical", "control-sm");
      expect(b.className).not.toMatch(/\b(?:p|px|py|h|size)-\d/);
    }
    // the submit is the primary pill: its radius is the optical one, not rounded-full
    expect(screen.getByRole("button", { name: "Submit" })).toHaveClass("optical-rounded");
    expect(screen.getByRole("button", { name: "Submit" })).not.toHaveClass("rounded-full");
    const trigger = screen.getByRole("combobox");
    expect(trigger.className).toContain("type-nav");
    expect(trigger.className).not.toMatch(/\bfont-medium\b/);
  });

  describe("PromptInputTabsList family — restyled to type roles", () => {
    it("renders a label and item without leaking raw text-* utilities", () => {
      render(
        <PromptInputTabsList>
          <PromptInputTabLabel>Files</PromptInputTabLabel>
          <PromptInputTabBody>
            <PromptInputTabItem>readme.md</PromptInputTabItem>
          </PromptInputTabBody>
        </PromptInputTabsList>,
      );

      const label = screen.getByText("Files");
      expect(label.className).toContain("type-label");
      expect(label.className).not.toMatch(/\btext-xs\b/);

      const item = screen.getByText("readme.md");
      expect(item.className).toContain("type-small");
      expect(item.className).not.toMatch(/\btext-xs\b/);
    });
  });

  it("tab items are optical rows and the label shares their inline inset", () => {
    render(
      <PromptInputTabsList>
        <PromptInputTabLabel>Files</PromptInputTabLabel>
        <PromptInputTabItem>readme.md</PromptInputTabItem>
      </PromptInputTabsList>,
    );
    expect(screen.getByText("readme.md")).toHaveClass("optical", "optical-sm");
    expect(screen.getByText("Files")).toHaveClass("optical-inline", "optical-sm");
    expect(screen.getByText("readme.md").className).not.toMatch(/\b(?:px|py|gap)-/);
  });
});

function Staged() {
  const attachments = usePromptInputAttachments();
  if (attachments.files.length === 0) return null;
  return (
    <PromptInputHeader>
      <Attachments variant="inline">
        {attachments.files.map((file) => (
          <Attachment data={file} key={file.id} onRemove={() => attachments.remove(file.id)}>
            <AttachmentInfo />
            <AttachmentRemove />
          </Attachment>
        ))}
      </Attachments>
    </PromptInputHeader>
  );
}

describe("PromptInput — Backspace asks like the remove button (cycle 5)", () => {
  it("Backspace on an empty field opens the same confirm, and only Remove removes", async () => {
    const user = setup();
    const { container } = render(
      <PromptInput onSubmit={() => undefined}>
        <Staged />
        <PromptInputBody>
          <PromptInputTextarea aria-label="Message" />
        </PromptInputBody>
      </PromptInput>,
    );
    const input = container.querySelector<HTMLInputElement>('input[type="file"]')!;
    await user.upload(input, new File(["x"], "notes.txt", { type: "text/plain" }));
    expect(await screen.findByRole("button", { name: "Remove notes.txt" })).toBeInTheDocument();

    await user.click(screen.getByRole("textbox", { name: "Message" }));
    await user.keyboard("{Backspace}");
    const dialog = await screen.findByRole("alertdialog", { name: "Remove this attachment?" });
    expect(dialog).toBeInTheDocument();

    // Cancel keeps the file: nothing is gone on a single keystroke.
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByRole("button", { name: "Remove notes.txt" })).toBeInTheDocument();

    await user.click(screen.getByRole("textbox", { name: "Message" }));
    await user.keyboard("{Backspace}");
    await user.click(await screen.findByRole("button", { name: "Remove" }));
    expect(screen.queryByRole("button", { name: "Remove notes.txt" })).toBeNull();
  });

  it("Backspace in a field with text edits the text and asks nothing", async () => {
    const user = setup();
    const { container } = render(
      <PromptInput onSubmit={() => undefined}>
        <Staged />
        <PromptInputBody>
          <PromptInputTextarea aria-label="Message" />
        </PromptInputBody>
      </PromptInput>,
    );
    const input = container.querySelector<HTMLInputElement>('input[type="file"]')!;
    await user.upload(input, new File(["x"], "notes.txt", { type: "text/plain" }));
    await user.type(screen.getByRole("textbox", { name: "Message" }), "ab{Backspace}");
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue("a");
    expect(screen.queryByRole("alertdialog")).toBeNull();
  });
});

describe("PromptInput — toolbar corner (cycle 5)", () => {
  it("tool buttons and submit take the input group's corner formula; the footer band sits at the formula's inset", () => {
    render(
      <PromptInput onSubmit={() => undefined}>
        <PromptInputBody>
          <PromptInputTextarea />
        </PromptInputBody>
        <PromptInputFooter data-testid="footer">
          <PromptInputTools>
            <PromptInputButton aria-label="Add">+</PromptInputButton>
          </PromptInputTools>
          <PromptInputSubmit status="ready" />
        </PromptInputFooter>
      </PromptInput>,
    );
    const corner = "in-data-[slot=input-group-addon]:rounded-[calc(var(--slot-radius)-var(--slot-py)+var(--py))]";
    expect(screen.getByRole("button", { name: "Add" })).toHaveClass(corner);
    expect(screen.getByRole("button", { name: "Submit" })).toHaveClass(corner);
    expect(screen.getByTestId("footer")).toHaveClass("-mx-[calc(var(--pad)-var(--py)+var(--py-md))]", "-mb-(--py-md)");
    expect(document.querySelector("[data-slot=input-group]")).toHaveClass("[--slot-radius:var(--radius-2xl)]");
  });
});
