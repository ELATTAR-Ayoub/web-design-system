import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Attachment,
  AttachmentEmpty,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
  getAttachmentLabel,
  getMediaCategory,
  type AttachmentData,
} from "@/components/ai-elements/attachments";

const img = { id: "1", type: "file", mediaType: "image/png", filename: "p.png", url: "https://x.test/p.png" } as AttachmentData;
const doc = { id: "2", type: "file", mediaType: "application/pdf", filename: "d.pdf", url: "https://x.test/d.pdf" } as AttachmentData;
const src = { id: "3", type: "source-document", mediaType: "text/html", title: "Site", sourceId: "s" } as AttachmentData;

describe("attachments helpers", () => {
  it("categorises and labels", () => {
    expect(getMediaCategory(img)).toBe("image");
    expect(getMediaCategory(doc)).toBe("document");
    expect(getMediaCategory(src)).toBe("source");
    expect(getAttachmentLabel(src)).toBe("Site");
    expect(getAttachmentLabel({ ...img, filename: undefined } as AttachmentData)).toBe("Image");
  });
});

describe("Attachments", () => {
  it.each(["grid", "inline", "list"] as const)("%s variant renders and removes", async (variant) => {
    const onRemove = vi.fn();
    render(
      <Attachments variant={variant}>
        <Attachment data={doc} onRemove={onRemove}>
          <AttachmentPreview />
          <AttachmentInfo showMediaType />
          <AttachmentRemove />
        </Attachment>
      </Attachments>,
    );
    if (variant !== "grid") {
      expect(screen.getByText("d.pdf")).toHaveClass("type-small");
      expect(screen.getByText("application/pdf")).toHaveClass("text-muted-foreground");
    }
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Remove d.pdf" }));
    expect(onRemove).not.toHaveBeenCalled();
    const confirm = await screen.findByRole("alertdialog", { name: "Remove this attachment?" });
    expect(confirm).toHaveAccessibleDescription("d.pdf");
    await user.click(within(confirm).getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalled();
  });
  it("remove control is optical and always visible: grid a small pill, inline the chip's trailing icon, list a square icon button", () => {
    for (const variant of ["grid", "inline", "list"] as const) {
      const { unmount } = render(
        <Attachments variant={variant}>
          <Attachment data={doc} onRemove={() => {}}>
            <AttachmentPreview />
            <AttachmentRemove />
          </Attachment>
        </Attachments>,
      );
      const remove = screen.getByRole("button", { name: "Remove d.pdf" });
      // never hidden behind hover, never a padding override
      expect(remove.className).not.toMatch(/opacity-0|\bp-0\b|-m-/);
      if (variant === "grid") {
        expect(remove).toHaveAttribute("data-size", "icon-xs");
        expect(remove).toHaveClass("optical", "optical-pill", "absolute", "top-1", "end-1");
      }
      if (variant === "list") {
        expect(remove).toHaveAttribute("data-size", "icon-sm");
        expect(remove).toHaveClass("optical", "rounded-md");
      }
      if (variant === "inline") {
        // a glyph box placed by the chip's optical rule, hit area stretched by `hit-area`
        expect(remove).toHaveAttribute("data-optical-icon");
        expect(remove).toHaveClass("hit-area");
      }
      unmount();
    }
  });
  it("inline chip is an optical 32px control (sm) in the nav role, preview as its icon", () => {
    const { container } = render(
      <Attachments variant="inline">
        <Attachment data={doc}>
          <AttachmentPreview />
        </Attachment>
      </Attachments>,
    );
    const chip = container.querySelector("[data-slot=attachment]");
    expect(chip).toHaveClass("optical", "optical-sm", "glyph-lg", "type-nav");
    expect(chip?.className).not.toMatch(/\b(h-8|px-|gap-)/);
    expect(container.querySelector("[data-slot=attachment-preview]")).toHaveAttribute("data-optical-icon");
  });
  it("loading and invalid states", () => {
    const { container, rerender } = render(
      <Attachments variant="inline">
        <Attachment data={doc} loading>
          <AttachmentPreview />
        </Attachment>
      </Attachments>,
    );
    expect(container.querySelector("[data-slot=attachment]")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status", { name: "Uploading" })).toBeInTheDocument();
    rerender(
      <Attachments variant="inline">
        <Attachment data={doc} invalid>
          <AttachmentPreview />
        </Attachment>
      </Attachments>,
    );
    expect(container.querySelector("[data-slot=attachment]")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Upload failed")).toBeInTheDocument();
  });
  it("renders image preview and hides remove without onRemove", () => {
    render(
      <Attachments>
        <Attachment data={img}>
          <AttachmentPreview />
          <AttachmentRemove />
        </Attachment>
      </Attachments>,
    );
    expect(screen.getByAltText("p.png")).toHaveAttribute("src", "https://x.test/p.png");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
  it("empty state", () => {
    render(<AttachmentEmpty />);
    expect(screen.getByText("No attachments")).toHaveClass("type-small");
  });
});

describe("AttachmentRemove — focus after removing (cycle 4)", () => {
  function Row() {
    const [items, setItems] = useState([img, doc]);
    return (
      <Attachments variant="inline">
        {items.map((item) => (
          <Attachment
            data={item}
            key={item.id}
            onRemove={() => setItems((all) => all.filter((each) => each.id !== item.id))}
          >
            <AttachmentPreview />
            <AttachmentRemove />
          </Attachment>
        ))}
      </Attachments>
    );
  }

  it("moves focus to the next attachment's remove control", async () => {
    const user = userEvent.setup();
    render(<Row />);
    await user.click(screen.getByRole("button", { name: "Remove p.png" }));
    const confirm = await screen.findByRole("alertdialog");
    await user.click(within(confirm).getByRole("button", { name: "Remove" }));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(screen.getByRole("button", { name: "Remove d.pdf" })).toHaveFocus();
  });
});
