import { ReceiptText, XCircle } from "lucide-react";

import { Panel } from "@/components/ds/kit";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const COLUMNS = 5;
const SKELETON_ROWS = ["s1", "s2", "s3"];

/** The header every state keeps, so the columns never move when data lands. */
function Header({ disabled = false }: { disabled?: boolean }) {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>
          <Checkbox disabled={disabled} aria-label="Select all rows" />
        </TableHead>
        <TableHead>Type</TableHead>
        <TableHead>Detail</TableHead>
        <TableHead className="text-end">Amount</TableHead>
        <TableHead className="text-end">Status</TableHead>
      </TableRow>
    </TableHeader>
  );
}

/**
 * Each skeleton takes the typography of the cell it stands in for, so
 * `h-(--lh)` is that cell's own line box and the row lands at the height of a
 * real one. The status skeleton is a Badge's optical box with nothing in it.
 */
export function TableLoadingState() {
  return (
    <Table aria-busy="true" aria-label="Transactions, loading">
      <Header disabled />
      <TableBody>
        {SKELETON_ROWS.map((key) => (
          <TableRow key={key}>
            <TableCell>
              <Checkbox disabled aria-label="Select row" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-(--lh) w-28" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-(--lh) w-36" />
            </TableCell>
            <TableCell className="type-number-base">
              <Skeleton className="ms-auto h-(--lh) w-20" />
            </TableCell>
            <TableCell className="text-end">
              <Skeleton as="span" className="optical optical-xs optical-rounded type-label w-20 align-middle" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function TableEmptyState() {
  return (
    <Table aria-label="Transactions">
      <Header disabled />
      <TableBody>
        <TableRow>
          <TableCell colSpan={COLUMNS} className="whitespace-normal">
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Icon icon={ReceiptText} size="md" tone="muted" />
                </EmptyMedia>
                <EmptyTitle>No transactions yet</EmptyTitle>
                <EmptyDescription>
                  Deposits, pack purchases and sales show up here the moment
                  they settle.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="sm">Make a deposit</Button>
              </EmptyContent>
            </Empty>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

export function TableErrorState() {
  return (
    <Table aria-label="Transactions">
      <Header disabled />
      <TableBody>
        <TableRow>
          <TableCell colSpan={COLUMNS} className="whitespace-normal">
            <Alert variant="destructive">
              <Icon icon={XCircle} size="md" tone="inherit" />
              <AlertTitle>Transactions didn&rsquo;t load</AlertTitle>
              <AlertDescription>
                The connection dropped before the list arrived. Your balance
                is unaffected: try again, or check back in a minute.
              </AlertDescription>
              <AlertAction>
                <Button variant="secondary" size="sm">
                  Try again
                </Button>
              </AlertAction>
            </Alert>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

const SELECTED_ROWS = [
  { id: "a", type: "Card sale", detail: "Voidwing Ascendant", amount: "+$1,240.00", selected: true },
  { id: "b", type: "Deposit", detail: "Card ···· 4242", amount: "+$250.00", selected: false },
  { id: "c", type: "Reward", detail: "Weekly leaderboard · 4th", amount: "+$50.00", selected: false },
];

/**
 * Selected is more than the hover fill (reel 10): the row also reads in the
 * nav weight and wears an action-ink hairline. Hover the other rows to compare.
 */
export function TableSelectedState() {
  return (
    <Table aria-label="Transactions, one selected">
      <Header />
      <TableBody>
        {SELECTED_ROWS.map((r) => (
          <TableRow key={r.id} data-state={r.selected ? "selected" : undefined}>
            <TableCell>
              <Checkbox defaultChecked={r.selected} aria-label={"Select " + r.detail} />
            </TableCell>
            <TableCell>{r.type}</TableCell>
            <TableCell className="text-muted-foreground">{r.detail}</TableCell>
            <TableCell className="type-number-base text-end">{r.amount}</TableCell>
            <TableCell className="text-end">
              <Badge variant="success">Completed</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** Each state's panel: a 16px tile inset at every width, so a table keeps its
 *  columns on a phone. */
const STATE_PANEL = { flush: true, bodyClassName: "p-4" } as const;

export function TableStatesShowcase() {
  return (
    <div className="grid w-full grid-cols-1 gap-4">
      <Panel label="selected" note="fill + nav weight + action-ink ring, a cue hover never gives" {...STATE_PANEL}>
        <TableSelectedState />
      </Panel>
      <Panel label="loading" note="aria-busy · skeleton rows at the real row height" {...STATE_PANEL}>
        <TableLoadingState />
      </Panel>
      <Panel label="empty" note="what will appear here, and one way in" {...STATE_PANEL}>
        <TableEmptyState />
      </Panel>
      <Panel label="error" note="failed to load · says what happened, offers a retry" {...STATE_PANEL}>
        <TableErrorState />
      </Panel>
    </div>
  );
}
