import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Question,
  QuestionActions,
  QuestionDescription,
  QuestionInput,
  QuestionOption,
  QuestionOptions,
  QuestionPrompt,
  QuestionSubmit,
} from "@/components/ai-elements/question";

const tree = (props: Partial<ComponentProps<typeof Question>> = {}) => (
  <Question {...props}>
    <QuestionPrompt>Pick</QuestionPrompt>
    <QuestionDescription>help</QuestionDescription>
    <QuestionOptions>
      <QuestionOption value="a">A</QuestionOption>
      <QuestionOption value="b">B</QuestionOption>
    </QuestionOptions>
    <QuestionInput placeholder="other" />
    <QuestionActions>
      <QuestionSubmit />
    </QuestionActions>
  </Question>
);

describe("Question", () => {
  it("single: selects one, submits the response", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(tree({ onSubmit }));
    expect(screen.getByText("Pick")).toHaveClass("type-nav");
    expect(screen.getByRole("radiogroup")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: "A" }));
    await user.click(screen.getByRole("radio", { name: "B" }));
    expect(screen.getByRole("radio", { name: "A" })).toHaveAttribute("aria-checked", "false");
    expect(screen.getByRole("radio", { name: "B" })).toHaveAttribute("aria-checked", "true");
    await user.type(screen.getByPlaceholderText("other"), " note ");
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(onSubmit.mock.calls[0][0]).toEqual({ selectedValues: ["b"], text: "note" });
  });
  it("multiple: toggles several", async () => {
    const user = userEvent.setup();
    render(tree({ selectionMode: "multiple" }));
    await user.click(screen.getByRole("checkbox", { name: "A" }));
    await user.click(screen.getByRole("checkbox", { name: "B" }));
    expect(screen.getByRole("checkbox", { name: "A" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("checkbox", { name: "B" })).toHaveAttribute("aria-checked", "true");
  });
  it("disabled blocks everything", () => {
    render(tree({ disabled: true, defaultValue: { selectedValues: ["a"], text: "" } }));
    expect(screen.getByRole("radio", { name: "A" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();
  });

  it("async submit: busy while it runs, an error with a retry hint if it fails", async () => {
    const user = userEvent.setup();
    let reject: (reason?: unknown) => void = () => {};
    const onSubmit = vi.fn(() => new Promise<void>((_, r) => { reject = r; }));
    render(tree({ onSubmit }));
    await user.click(screen.getByRole("radio", { name: "A" }));
    await user.click(screen.getByRole("button", { name: "Submit" }));
    const submit = screen.getByRole("button", { name: "Submit" });
    expect(submit).toHaveAttribute("aria-busy", "true");
    expect(submit).toBeDisabled();
    reject(new Error("offline"));
    expect(await screen.findByRole("alert")).toHaveTextContent("Your answer was not sent");
    expect(screen.getByRole("button", { name: "Submit" })).not.toHaveAttribute("aria-busy");
  });
});

describe("Question — keyboard and names (cycle 4)", () => {
  it("the options group is named by the prompt", () => {
    render(tree());
    expect(screen.getByRole("radiogroup", { name: "Pick" })).toBeInTheDocument();
  });

  it("single choice: one tab stop once chosen, arrows move and choose", async () => {
    const user = userEvent.setup();
    render(tree());
    const a = screen.getByRole("radio", { name: "A" });
    const b = screen.getByRole("radio", { name: "B" });
    await user.click(a);
    expect(a).toHaveAttribute("aria-checked", "true");
    expect(b).toHaveAttribute("tabindex", "-1");
    a.focus();
    await user.keyboard("{ArrowRight}");
    expect(b).toHaveFocus();
    expect(b).toHaveAttribute("aria-checked", "true");
    expect(a).toHaveAttribute("aria-checked", "false");
    await user.keyboard("{Home}");
    expect(a).toHaveFocus();
    expect(a).toHaveAttribute("aria-checked", "true");
  });
});
