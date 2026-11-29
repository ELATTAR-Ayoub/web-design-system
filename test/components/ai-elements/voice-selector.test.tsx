/**
 * @covers ai-voice-selector
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import {
  VoiceSelector,
  VoiceSelectorAccent,
  VoiceSelectorAge,
  VoiceSelectorAttributes,
  VoiceSelectorBullet,
  VoiceSelectorContent,
  VoiceSelectorDescription,
  VoiceSelectorEmpty,
  VoiceSelectorGender,
  VoiceSelectorGroup,
  VoiceSelectorInput,
  VoiceSelectorItem,
  VoiceSelectorList,
  VoiceSelectorName,
  VoiceSelectorPreview,
  VoiceSelectorTrigger,
} from "@/components/ai-elements/voice-selector";

const setup = () => userEvent.setup({ pointerEventsCheck: 0 });

function Example({ onValueChange }: { onValueChange?: (v?: string) => void }) {
  return (
    <VoiceSelector onValueChange={onValueChange}>
      <VoiceSelectorTrigger>Pick a voice</VoiceSelectorTrigger>
      <VoiceSelectorContent>
        <VoiceSelectorInput placeholder="Search voices..." />
        <VoiceSelectorList>
          <VoiceSelectorEmpty>No voices found.</VoiceSelectorEmpty>
          <VoiceSelectorGroup heading="Voices">
            <VoiceSelectorItem onSelect={() => onValueChange?.("ada")} value="ada">
              <VoiceSelectorName>Ada</VoiceSelectorName>
              <VoiceSelectorDescription>Warm and clear</VoiceSelectorDescription>
              <VoiceSelectorAttributes>
                <VoiceSelectorGender value="female" />
                <VoiceSelectorBullet />
                <VoiceSelectorAccent value="british" />
                <VoiceSelectorBullet />
                <VoiceSelectorAge>34</VoiceSelectorAge>
              </VoiceSelectorAttributes>
            </VoiceSelectorItem>
            <VoiceSelectorItem value="bo">
              <VoiceSelectorName>Bo</VoiceSelectorName>
            </VoiceSelectorItem>
          </VoiceSelectorGroup>
        </VoiceSelectorList>
      </VoiceSelectorContent>
    </VoiceSelector>
  );
}

describe("VoiceSelector", () => {
  it("opens, lists voices, and selecting reports the value", async () => {
    const user = setup();
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "Pick a voice" }));
    await screen.findByText("Ada");
    // No corner ✕ over the search field.
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
    await user.click(screen.getByText("Ada"));
    expect(onValueChange).toHaveBeenCalledWith("ada");
  });

  it("filters by search text and shows the empty state", async () => {
    const user = setup();
    render(<Example />);
    await user.click(screen.getByRole("button", { name: "Pick a voice" }));
    await user.type(await screen.findByPlaceholderText("Search voices..."), "zzz");
    expect(await screen.findByText("No voices found.")).toBeInTheDocument();
  });

  it("attribute parts carry type-small, never raw text-xs", async () => {
    const user = setup();
    render(<Example />);
    await user.click(screen.getByRole("button", { name: "Pick a voice" }));
    const age = await screen.findByText("34");
    expect(age.className).toContain("type-small");
    expect(age.className).toContain("tabular-nums");
    expect(age.className).not.toMatch(/\btext-xs\b/);
    expect(screen.getByText("Warm and clear").className).toContain("type-small");
    expect(screen.getByText("Ada").className).toContain("type-nav");
    expect(screen.getByText("🇬🇧")).toBeInTheDocument();
    // gender renders a decorative icon through <Icon>
    expect(age.closest("[data-slot='command-item']")?.querySelector("svg[aria-hidden='true']")).not.toBeNull();
  });
});

describe("VoiceSelectorPreview", () => {
  it("plays, shows pause while playing, and disables while loading", async () => {
    const user = setup();
    const onPlay = vi.fn();
    const { rerender } = render(<VoiceSelectorPreview onPlay={onPlay} />);
    await user.click(screen.getByRole("button", { name: "Play preview" }));
    expect(onPlay).toHaveBeenCalledTimes(1);

    // Nested in a row: a 28px square icon-only Button, no size override.
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("data-size", "icon-xs");
    expect(button).toHaveClass("optical", "glyph-xs");
    expect(button.className).not.toMatch(/\bsize-6\b|after:-inset/);

    rerender(<VoiceSelectorPreview playing />);
    expect(screen.getByRole("button", { name: "Pause preview" })).toBeEnabled();

    rerender(<VoiceSelectorPreview loading />);
    expect(screen.getByRole("button", { name: "Loading preview" })).toBeDisabled();
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");

    rerender(<VoiceSelectorPreview error />);
    expect(screen.getByRole("button", { name: /Preview failed/ })).toHaveAttribute("aria-invalid", "true");
  });
});

describe("VoiceSelectorList loading", () => {
  it("holds the rows with skeletons and announces the wait", async () => {
    const user = setup();
    render(
      <VoiceSelector>
        <VoiceSelectorTrigger>Pick a voice</VoiceSelectorTrigger>
        <VoiceSelectorContent>
          <VoiceSelectorInput placeholder="Search voices..." />
          <VoiceSelectorList loading>
            <VoiceSelectorItem value="ada">Ada</VoiceSelectorItem>
          </VoiceSelectorList>
        </VoiceSelectorContent>
      </VoiceSelector>,
    );
    await user.click(screen.getByText("Pick a voice"));
    // CommandLoading is the list itself: a busy listbox named by what it waits on.
    expect(await screen.findByRole("listbox", { name: "Loading voices" })).toHaveAttribute("aria-busy", "true");
    expect(document.querySelectorAll("[data-slot=voice-selector-loading] [data-slot=skeleton]")).toHaveLength(3);
    expect(screen.queryByText("Ada")).toBeNull();
  });
  it("shows an error with a retry in place of the list", async () => {
    const user = setup();
    const onRetry = vi.fn();
    render(
      <VoiceSelector>
        <VoiceSelectorTrigger>Pick a voice</VoiceSelectorTrigger>
        <VoiceSelectorContent>
          <VoiceSelectorList error="Couldn't load the voices." onRetry={onRetry}>
            <VoiceSelectorItem value="ada">Ada</VoiceSelectorItem>
          </VoiceSelectorList>
        </VoiceSelectorContent>
      </VoiceSelector>,
    );
    await user.click(screen.getByText("Pick a voice"));
    expect(await screen.findByRole("alert")).toHaveTextContent("Couldn't load the voices.");
    expect(screen.queryByText("Ada")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
