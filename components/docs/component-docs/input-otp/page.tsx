import { CheckCircle2 } from "lucide-react";

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import { Meta, Note, StateCell, StateGrid } from "@/components/ds/kit";

import { VerifyCodeSpecimen } from "./input-otp-verify-specimen";
import { meta } from "./meta";

/** Six slots, three and three: the shape every state cell draws. */
function Slots(props: Omit<React.ComponentProps<typeof InputOTP>, "maxLength" | "render" | "children">) {
  return (
    <InputOTP maxLength={6} {...props}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}

export const spec: ComponentDocSpec = {
  name: "input-otp",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "Six digits, grouped three and three, printed in Geist with tabular figures. Type the code below and it actually verifies on the sixth digit.",
      label: "Verify email",
      render: <VerifyCodeSpecimen />,
      source: `"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";

const VALID_CODE = "408291";

export function VerifyCodeSpecimen() {
  const [status, setStatus] = useState<"entering" | "checking" | "verified" | "rejected">("entering");

  async function handleComplete(value: string) {
    setStatus("checking");
    await new Promise((r) => setTimeout(r, 700));
    setStatus(value === VALID_CODE ? "verified" : "rejected");
  }

  return (
    <div>
      <InputOTP maxLength={6} onComplete={handleComplete} disabled={status !== "entering" && status !== "rejected"} aria-label="Verification code">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      {status === "checking" && <p><Spinner aria-hidden /> Checking</p>}
      {status === "verified" && <p><Icon icon={CheckCircle2} tone="success" /> Email verified</p>}
      {status === "rejected" && <p><Icon icon={XCircle} tone="error" /> That code doesn't match.</p>}
    </div>
  );
}`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "Email verification and two-factor authentication. A product screen controls the value so it can submit as soon as the sixth digit lands.",
      language: "tsx",
      code: `"use client";

import { useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";

export function VerificationCodeField() {
  const [code, setCode] = useState("");
  return (
    <InputOTP
      maxLength={6}
      value={code}
      onChange={setCode}
      onComplete={(value) => submitCode(value)}
      aria-label="Verification code"
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "Empty and partially filled, both uncontrolled here via defaultValue so the specimen needs no client state: a real flow passes value and onChange as shown in Usage.",
      label: "Empty and partially filled",
      render: (
        <div className="space-y-8">
          <div>
            <p className="type-small mb-4 text-muted-foreground">Empty</p>
            <InputOTP maxLength={6} aria-label="Verification code, empty">
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>
          <div>
            <p className="type-small mb-4 text-muted-foreground">Partially filled</p>
            <InputOTP maxLength={6} defaultValue="4082" aria-label="Verification code, partially filled">
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>
        </div>
      ),
      source: `<InputOTP maxLength={6} defaultValue="4082" aria-label="Verification code">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      blocks: [
        {
          label: "InputOTP",
          body: (
            <Meta
              items={[
                { k: "maxLength", v: "number, required. Sets the digit count: the OTPInput primitive it wraps." },
                { k: "value", v: "string. Controlled value; pair with onChange for a real flow." },
                { k: "defaultValue", v: "string. Uncontrolled initial value." },
                { k: "onChange", v: "(value: string) => void, from the underlying OTPInput." },
                { k: "onComplete", v: "(value: string) => void. Fires once maxLength digits are entered." },
                { k: "containerClassName", v: "Merged onto the outer flex container (data-slot=\"input-otp\")." },
                { k: "className", v: "Merged onto the input-otp package's hidden native input." },
                { k: "...props", v: "Every other OTPInput prop from the input-otp package, forwarded directly." },
              ]}
            />
          ),
        },
        {
          label: "InputOTPGroup",
          body: (
            <Meta
              items={[
                { k: "className", v: "Merged onto the group root: a flex row with gap-1.5 between the separate slot boxes; it draws no border or fill of its own." },
                { k: "...props", v: "Every other <div> attribute, forwarded directly." },
              ]}
            />
          ),
        },
        {
          label: "InputOTPSlot",
          body: (
            <Meta
              items={[
                { k: "index", v: "number, required. Which OTPInputContext slot (char, hasFakeCaret, isActive) this box renders." },
                { k: "Box", v: "Fixed: a size-10 (40px) filled box, rounded-lg bg-muted, no border, type-nav tabular digits. The active slot (data-active, the caret position) takes the 2px ring outline offset 2px through focus-ring-active, since real focus sits on the hidden input; aria-invalid on the slot draws the 1.5px destructive ring (invalid-ring). A disabled control dims the whole group to 40% through disabled-dim-within on the container." },
                { k: "className", v: "Merged onto the slot root." },
                { k: "...props", v: "Every other <div> attribute, forwarded directly." },
              ]}
            />
          ),
        },
        {
          label: "InputOTPSeparator",
          body: (
            <Meta
              items={[
                { k: "role", v: "\"separator\", fixed: a decorative divider between groups, not a slot." },
                { k: "...props", v: "Every other <div> attribute, forwarded directly." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "states",
      title: "States",
      description:
        "InputOTP has one control-level disabled state and one per-slot condition (active) driven by the caret position rather than by focus alone.",
      blocks: [
        {
          body: (
            <StateGrid cols={3}>
              <StateCell label="rest / empty">
                <Slots aria-label="Rest" />
              </StateCell>
              <StateCell label="filled">
                <Slots defaultValue="408291" aria-label="Filled" />
              </StateCell>
              <StateCell label="error" note="aria-invalid on the control; every slot wears the ring">
                <Slots defaultValue="4082" aria-invalid aria-label="Error" />
              </StateCell>
              <StateCell label="disabled" note="40% on the container: disabled-dim-within">
                <Slots defaultValue="4082" disabled aria-label="Disabled" />
              </StateCell>
              <StateCell label="loading" note="Held while the code is checked">
                <div className="flex flex-col items-center gap-3" aria-busy="true">
                  <Slots defaultValue="408291" disabled aria-label="Checking" />
                  <p role="status" className="type-small optical-mark text-muted-foreground">
                    <Spinner aria-hidden />
                    Checking
                  </p>
                </div>
              </StateCell>
              <StateCell label="success" note="Verified: held, with the outcome beneath">
                <div className="flex flex-col items-center gap-3">
                  <Slots defaultValue="408291" disabled aria-label="Verified" />
                  <p role="status" className="type-small optical-mark text-success-ink">
                    <Icon icon={CheckCircle2} size="sm" tone="success" />
                    Email verified
                  </p>
                </div>
              </StateCell>
            </StateGrid>
          ),
        },
        {
          body: (
            <Note tone="action" title="Reading the omitted rows">
              <p>
                <strong>hover</strong> and <strong>focus-visible</strong> are not drawn as
                separate static specimens: the active slot (data-active, driven by caret
                position, not CSS :focus) already carries the ring outline,
                and it can only be demonstrated by focusing the live control, not
                screenshotted as a fixed state.
              </p>
              <p className="mt-2">
                <strong>pressed</strong> is N/A: entry is synchronous, keystroke by
                keystroke, with no held-down visual distinct from typing.{" "}
                <strong>loading</strong> and <strong>success</strong> are the
                control held (disabled) with the outcome in a status line beneath,
                the same composition the Preview runs live.
              </p>
            </Note>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description:
        "InputOTP renders a single hidden native <input> beneath the visible slots: the slots are decorative rendering, and the real text field carries focus, typing, selection and paste.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Accessible name",
                  v: "None by default: pass aria-label (as every specimen above does) or aria-labelledby, since InputOTP renders no visible label of its own.",
                },
                {
                  k: "Paste",
                  v: "Pasting a full code fills every slot from a single paste event on the hidden input, rather than requiring one paste per digit.",
                },
                {
                  k: "Error announcement",
                  v: "aria-invalid on InputOTP reaches the hidden input, which is what assistive tech reads; the visual destructive ring is per slot, so pass aria-invalid to each InputOTPSlot too (as the error specimen does). Pair it with a written error message, as with any field.",
                },
                {
                  k: "Target size",
                  v: "Each slot is drawn at size-10 (40px), just under --size-target-min (44px): the six-slot row is treated as one continuous control rather than six discrete targets, matching how a native OTP input group is operated (typing, not individually tapping each box).",
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "keyboard",
      title: "Keyboard",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Tab / Shift+Tab", v: "Moves focus to and from the whole control in document order: Tab does not step between individual slots." },
                { k: "Digits", v: "Advance the caret to the next slot automatically as each character is typed." },
                { k: "Backspace", v: "Deletes the current digit and moves the caret back one slot." },
                { k: "Left / Right arrows", v: "Move the caret between slots without deleting." },
                { k: "Ctrl/Cmd+V", v: "Pastes a full code across every slot from one event; see Accessibility." },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "responsive",
      title: "Responsive",
      description:
        "Every slot is a fixed size-10 (40px) box laid out in an inline flex row that never wraps. InputOTP does not reflow across widths; it simply stays the width its maxLength dictates.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "375–1920px",
                  v: "A 6-digit code (the shape in every specimen above) renders at roughly 290px wide including the gaps and the separator: well inside a 375px viewport with room to spare; there is no breakpoint that changes slot size or wrapping.",
                },
                {
                  k: "Very long codes",
                  v: "Because the row never wraps, a maxLength large enough to exceed the viewport (well beyond the 4–8 digit codes this system uses) would overflow rather than reflow: a caller choosing an unusually long code is responsible for checking it fits.",
                },
                {
                  k: "200% zoom",
                  v: "Slots are a fixed size (size-10), not sized from their text, so zoom scales the whole control like any other fixed-size box rather than reflowing its layout.",
                },
                {
                  k: "RTL",
                  v: "Every slot is its own rounded-lg box, so there are no direction-dependent corners to mirror; the separator's px-1 is symmetric, and the digit entry order is unaffected since OTPInput tracks the underlying value, not visual position.",
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "source",
      title: "Source",
      blocks: [
        { body: <SourceMeta sourcePath={meta.sourcePath} exports={meta.exports} /> },
      ],
    },
  ],
};
