import { CircleAlert, PackageOpen, Truck } from "lucide-react";

import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Code, Meta, Note, Row, StateCell, StateGrid } from "@/components/ds/kit";

import { meta } from "./meta";

/** The order summary every specimen shows: a filled list whose rows clear the
 *  edge by the optical lg inset. */
const SUMMARY = "my-2 flex flex-col gap-1 rounded-xl bg-muted p-2";
const SUMMARY_ROW = "optical-row optical-lg justify-between";

export const spec: ComponentDocSpec = {
  name: "dialog",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "A modal confirmation on the real overlay: Cancel, the ✕, Escape and a click outside all dismiss it, and the trigger reopens it as often as needed.",
      render: (
        <div className="space-y-6">
          <Row>
            {/* NO `defaultOpen`. Measured on this page with it: the body
                took `pointer-events: none`, so the article could not be
                scrolled and no other section was reachable. `modal={false}`
                does not rescue it either — `DialogContent` always renders
                `DialogOverlay`, which is a fixed, full-viewport scrim whether
                the dialog traps focus or not. The trigger below opens the real
                component, which is what this section is for; a specimen must
                not take the page hostage to show itself. */}
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <Icon icon={PackageOpen} size="sm" tone="inherit" />
                  Open Pack
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm your purchase</DialogTitle>
                  <DialogDescription>
                    You are about to open 3 packs of Eclipse Vault. This cannot be reversed
                    once the cards are revealed.
                  </DialogDescription>
                </DialogHeader>
                <dl className={SUMMARY}>
                  <div className={SUMMARY_ROW}>
                    <dt className="type-small text-muted-foreground">3 × Eclipse Vault</dt>
                    <dd className="type-number-base text-foreground">$144.00</dd>
                  </div>
                  <div className={SUMMARY_ROW}>
                    <dt className="type-small text-muted-foreground">Total</dt>
                    <dd className="type-number-md text-foreground">$144.00</dd>
                  </div>
                </dl>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost">Cancel</Button>
                  </DialogClose>
                  <Button variant="premium">Confirm &amp; Open</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Row>
          <Note tone="action" title="Three zones, not one card">
            A muted header band (title, description, close), the lit body
            you are deciding on, and a muted footer band for the CTAs. A
            dialog is a container for a task, and the banding is what makes
            that structure readable at a glance. Escape and clicking the
            overlay both close it here, because nothing in a plain Dialog is
            destructive: an irreversible decision belongs to{" "}
            <Code>alert-dialog</Code> instead, which removes both of those
            exits. The specimen above starts closed on purpose, because a modal opened on page
            load puts <Code>pointer-events: none</Code> on the body and takes
            the rest of this page with it.
          </Note>
        </div>
      ),
      source: `<Dialog>
  <DialogTrigger asChild>
    <Button>Open Pack</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm your purchase</DialogTitle>
      <DialogDescription>
        You are about to open 3 packs of Eclipse Vault. This cannot be reversed
        once the cards are revealed.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="ghost">Cancel</Button>
      </DialogClose>
      <Button variant="premium">Confirm & Open</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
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
      description: "The minimal import and call: a header, a body, and a footer.",
      language: "tsx",
      code: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function ConfirmDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>This action can be undone later.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
    },
    {
      kind: "showcase",
      id: "states",
      title: "States",
      description:
        "A dialog whose confirm sends a request has two states between the press and the close. Submitting puts the loading on the button that was pressed (aria-busy, disabled, spinner in its icon slot) and holds Cancel, so the request cannot be abandoned half-way. A failure stays in the dialog, in an Alert above the decision, with the answer the reader needs first: was I charged? Success is the dialog closing, confirmed by a toast on the page beneath.",
      label: "Confirm purchase: submitting · error",
      render: (
        <StateGrid cols={2}>
          <StateCell label="submitting" note="Button loading; Cancel held">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open Pack</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm your purchase</DialogTitle>
                  <DialogDescription>
                    You are about to open 3 packs of Eclipse Vault.
                  </DialogDescription>
                </DialogHeader>
                <dl className={SUMMARY}>
                  <div className={SUMMARY_ROW}>
                    <dt className="type-small text-muted-foreground">Total</dt>
                    <dd className="type-number-md text-foreground">$144.00</dd>
                  </div>
                </dl>
                <DialogFooter>
                  <Button variant="ghost" disabled>
                    Cancel
                  </Button>
                  <Button variant="premium" loading>
                    Opening packs…
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </StateCell>
          <StateCell label="error" note="Alert in the body, retry on the same button">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open Pack</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm your purchase</DialogTitle>
                  <DialogDescription>
                    You are about to open 3 packs of Eclipse Vault.
                  </DialogDescription>
                </DialogHeader>
                <Alert variant="destructive">
                  <Icon icon={CircleAlert} size="md" tone="inherit" />
                  <AlertTitle>Couldn&rsquo;t open your packs</AlertTitle>
                  <AlertDescription>
                    Your card wasn&rsquo;t charged. Check your connection and try again.
                  </AlertDescription>
                </Alert>
                <dl className={SUMMARY}>
                  <div className={SUMMARY_ROW}>
                    <dt className="type-small text-muted-foreground">Total</dt>
                    <dd className="type-number-md text-foreground">$144.00</dd>
                  </div>
                </dl>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost">Cancel</Button>
                  </DialogClose>
                  <Button variant="premium">Try again</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </StateCell>
        </StateGrid>
      ),
      source: `const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");

<DialogContent>
  <DialogHeader>…</DialogHeader>
  {status === "error" && (
    <Alert variant="destructive">
      <Icon icon={CircleAlert} size="md" tone="inherit" />
      <AlertTitle>Couldn't open your packs</AlertTitle>
      <AlertDescription>
        Your card wasn't charged. Check your connection and try again.
      </AlertDescription>
    </Alert>
  )}
  <dl>{/* the summary */}</dl>
  <DialogFooter>
    <DialogClose asChild>
      <Button variant="ghost" disabled={status === "submitting"}>Cancel</Button>
    </DialogClose>
    <Button variant="premium" loading={status === "submitting"} onClick={confirm}>
      {status === "submitting" ? "Opening packs…" : status === "error" ? "Try again" : "Confirm & Open"}
    </Button>
  </DialogFooter>
</DialogContent>`,
    },
    {
      kind: "showcase",
      id: "variants",
      title: "Variants",
      description:
        "default is the standard header/body/footer composition: here with DialogHeader's optional icon, centred on the title's first line with the same space on every side. media adds a full-bleed visual lead via DialogMedia, drops the muted bands so header and footer sit on the panel, and gives the corner close button a bg-popover fill so it reads over the image, for announcements and promotions, not confirmations.",
      label: "default vs. media",
      render: (
        <Row>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Form dialog (default)</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader icon={<Icon icon={Truck} size="lg" tone="subtle" />}>
                <DialogTitle>Request shipment</DialogTitle>
                <DialogDescription>
                  Physical cards ship from our vault once a request is approved.
                </DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="dlg-ship-name">Full name</FieldLabel>
                  <Input id="dlg-ship-name" placeholder="As it appears on ID" />
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="ghost">Cancel</Button>
                </DialogClose>
                <Button>
                  <Icon icon={Truck} size="sm" tone="inherit" />
                  Request Shipment
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Media dialog</Button>
            </DialogTrigger>
            <DialogContent variant="media">
              <DialogMedia className="flex items-center justify-center bg-muted">
                <span className="type-small text-muted-foreground">Visual lead</span>
              </DialogMedia>
              <DialogHeader>
                <DialogTitle>Your order has shipped</DialogTitle>
                <DialogDescription>
                  It&rsquo;s on its way and should arrive by Thursday.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="ghost">Not now</Button>
                </DialogClose>
                <Button variant="default">Track order</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>
      ),
      source: `<DialogContent>
  {/* default — standard header/body/footer; icon sits on the title's first line */}
  <DialogHeader icon={<Icon icon={Truck} size="lg" tone="subtle" />}>
    <DialogTitle>Request shipment</DialogTitle>
  </DialogHeader>
</DialogContent>

<DialogContent variant="media">
  <DialogMedia>{/* full-bleed image or video */}</DialogMedia>
  <DialogHeader>…</DialogHeader>
  <DialogFooter>…</DialogFooter>
</DialogContent>`,
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      blocks: [
        {
          label: "Dialog / DialogTrigger / DialogPortal / DialogClose",
          body: (
            <Meta
              items={[
                {
                  k: "Dialog",
                  v: "Forwards every prop straight to Radix DialogPrimitive.Root: open, onOpenChange, defaultOpen, modal. Renders no DOM of its own.",
                },
                {
                  k: "DialogTrigger",
                  v: "Radix DialogPrimitive.Trigger. Pass asChild to make an existing element (typically a Button) the trigger instead of wrapping it.",
                },
                {
                  k: "DialogClose",
                  v: "Radix DialogPrimitive.Close. asChild lets any element (Button variant=\"ghost\", for instance) dismiss the dialog on click.",
                },
                {
                  k: "DialogPortal",
                  v: "Radix DialogPrimitive.Portal. Used internally by DialogContent; exported for a consumer composing a non-standard layout.",
                },
              ]}
            />
          ),
        },
        {
          label: "DialogContent",
          body: (
            <Meta
              items={[
                {
                  k: "variant",
                  v: "\"default\" · \"media\". Default: \"default\". default is rounded-2xl bg-popover with gap-4, no border, padded by p-(--px): the header title's own optical inset (the panel sets the h4 metrics with optical-vars optical-lg, about 21px), so body text and the title share one edge. \"media\" removes the content padding and gap (and widens the cap to sm:max-w-md) so DialogMedia bleeds to the edge, and turns the header and footer bands transparent and square.",
                },
                {
                  k: "showCloseButton",
                  v: "boolean. Default: true. The ✕ is a ghost icon-sm Button (32px) inset end-3 top-3 from the corner, with a radius concentric with the panel's (2xl minus the inset) and a hit area extended past its box; the header reserves pe-14 for it. false removes both: used when DialogFooter's own showCloseButton covers dismissal instead.",
                },
                {
                  k: "...props",
                  v: "Every Radix DialogPrimitive.Content prop (onOpenAutoFocus, onEscapeKeyDown, onPointerDownOutside, forceMount, etc.), forwarded directly.",
                },
              ]}
            />
          ),
        },
        {
          label: "Shared panel pieces",
          body: (
            <Meta
              items={[
                {
                  k: "PanelText",
                  v: "A display: contents wrapper in type-small. DialogContent and AlertDialogContent put their children in it: the panel sets the title's h4 metrics (optical-vars optical-lg) so its --px resolves to the header text inset, and PanelText sets everything inside back on 14/20 without adding a box to the panel's own layout.",
                },
                {
                  k: "panel*ClassName, PanelClose, PanelHeaderBody, keepOpenForToasts",
                  v: "The classes and parts Dialog, AlertDialog, Sheet and Drawer share (header, body, footer, title, description, overlay, the close button), exported from dialog.tsx so the four panels stay one design. Use them in a new panel; never copy the strings.",
                },
              ]}
            />
          ),
        },
        {
          label: "DialogHeader / DialogFooter / DialogMedia",
          body: (
            <Meta
              items={[
                {
                  k: "DialogHeader",
                  v: "React.ComponentProps<\"div\"> & { icon?: React.ReactNode }. The muted title/description band, bled to the content's edges: an optical-row optical-lg set in the title's type-h4 metrics, so the title clears the side by what it clears the top. icon is an optional leading glyph (raw svg gets glyph-lg; an Icon or any data-optical-icon keeps its own size) centred on the title's first line. Reserves pe-14 for the corner close button via a group-data hook.",
                },
                {
                  k: "DialogFooter",
                  v: "React.ComponentProps<\"div\"> & { showCloseButton?: boolean }. The muted button band: an optical-band (the same --py on every side and between buttons, so a button corner is concentric with the panel's), stacked flex-col-reverse below sm and an end-aligned row from sm up. showCloseButton (default false) appends a Button variant=\"secondary\" wrapped in DialogClose after the footer's own children.",
                },
                {
                  k: "DialogMedia",
                  v: "React.ComponentProps<\"div\">. A fixed aspect-video, overflow-hidden slot for an image or video: an anatomy slot of variant=\"media\", not a separate component.",
                },
              ]}
            />
          ),
        },
        {
          label: "DialogTitle / DialogDescription / DialogOverlay",
          body: (
            <Meta
              items={[
                {
                  k: "DialogTitle",
                  v: "Radix DialogPrimitive.Title. Required for every dialog: it is what the dialog's accessible name is built from. Rendering DialogContent without one produces a Radix console warning about a missing accessible name.",
                },
                {
                  k: "DialogDescription",
                  v: "Radix DialogPrimitive.Description. Optional, but supplies the dialog's aria-describedby when present.",
                },
                {
                  k: "DialogOverlay",
                  v: "Radix DialogPrimitive.Overlay. Rendered internally by DialogContent; exported for a consumer that needs to reference or restyle it directly.",
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description:
        "Built on Radix DialogPrimitive, which supplies the modal semantics: a focus trap, restored focus on close, and the ARIA relationships between trigger, title and description.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Role", v: "role=\"dialog\" (Radix default) with aria-modal=\"true\"." },
                {
                  k: "Accessible name",
                  v: "aria-labelledby, pointed automatically at DialogTitle's generated id. DialogTitle is required for this reason: its absence leaves the dialog unnamed.",
                },
                {
                  k: "Accessible description",
                  v: "aria-describedby, pointed at DialogDescription's id when one is present.",
                },
                {
                  k: "Focus management",
                  v: "On open, focus moves into the content (the first focusable element, or the content itself). Focus is trapped inside the dialog while open (Tab cannot reach the page behind it) and returns to the trigger on close.",
                },
                {
                  k: "Dismissal",
                  v: "Escape, a click on the overlay, and a click outside the content all close the dialog by default, in addition to any explicit DialogClose control.",
                },
                {
                  k: "Background inertness",
                  v: "The rest of the page is marked inert to assistive tech while the dialog is open, so a screen reader user cannot accidentally navigate into content behind the overlay.",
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
                { k: "Enter / Space", v: "Activates the trigger, opening the dialog." },
                { k: "Tab / Shift+Tab", v: "Cycles focus among the dialog's own focusable elements only; it cannot escape to the page behind it while open." },
                { k: "Escape", v: "Closes the dialog and returns focus to the trigger." },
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
        "DialogContent's width genuinely changes by viewport rather than just reflowing its content.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Below the sm breakpoint (640px)",
                  v: "max-w-[calc(100%-2rem)]: the dialog fills the viewport minus a 1rem margin on each side, so it never touches the screen edge on a phone; the footer stacks its buttons (flex-col-reverse), primary on top.",
                },
                {
                  k: "sm and above",
                  v: "Capped at sm:max-w-sm (default variant) or sm:max-w-md (media variant) and centred, rather than continuing to grow with the viewport.",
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
