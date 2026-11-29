import { CodeBlock } from "@/components/ds/code-block";
import { SourceMeta } from "@/components/docs/component-page/sections";
import type { ComponentDocSpec } from "@/components/docs/component-page/types";
import { Code, Meta, Note, Panel } from "@/components/ds/kit";

import { TransactionTableShowcase } from "./table-showcase";
import { TableStatesShowcase } from "./table-states";

import { meta } from "./meta";

const DATA_TABLE_SOURCE = `"use client";

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

const columns: ColumnDef<Sale>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
        aria-label="Select all rows on this page"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(v) => row.toggleSelected(!!v)}
        aria-label={\`Select \${row.original.card}\`}
      />
    ),
    enableSorting: false,
  },
  { accessorKey: "card", header: "Card" },
  {
    accessorKey: "price",
    header: "Price",
    // Money is tabular and right-aligned.
    cell: ({ row }) => (
      <span className="type-number-sm block text-end text-foreground">
        {money.format(row.original.price)}
      </span>
    ),
  },
];

export function DataTableDemo({ loading = false }: { loading?: boolean }) {
  // TanStack's own opt-out from the React Compiler: useReactTable() hands
  // back methods that read mutable state held on the table instance rather
  // than derived from props, which the compiler cannot see.
  "use no memo";

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const table = useReactTable({
    data: SALES,
    columns,
    getRowId: (row) => row.id, // stable id; without it, selection is
                                // keyed by array index and breaks on sort
    state: { sorting, columnFilters, rowSelection },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 4 } },
  });

  // aria-sort lives on TableHead, not on the trigger inside it: the trigger
  // is a real <button>, so sorting is reachable by keyboard.
  return (
    <TableHead
      aria-sort={
        sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined
      }
    >
      <Button type="button" variant="ghost" size="xs" onClick={header.column.getToggleSortingHandler()}>
        {flexRender(header.column.columnDef.header, header.getContext())}
      </Button>
    </TableHead>
  );
}`;

export const spec: ComponentDocSpec = {
  name: "table",
  sections: [
    {
      kind: "showcase",
      id: "preview",
      title: "Preview",
      description:
        "Transaction history, sortable and selectable. Click \"Amount\" to sort by it, check a row (or \"select all\") and a bulk-action bar appears above the table: every figure stays right-aligned and tabular so the decimal points form a column the eye can scan.",
      render: (
        <Panel label="Transaction history" flush bodyClassName="p-4">
          <TransactionTableShowcase />
        </Panel>
      ),
      source: `const [sortDir, setSortDir] = useState<"asc" | "desc" | null>(null);
const [selected, setSelected] = useState<Set<string>>(new Set());

{selected.size > 0 && (
  <div className="optical-band flex items-center justify-between rounded-lg bg-muted type-small">
    <span>{selected.size} selected</span>
    <Button size="sm" onClick={flagSelected}>Flag for review</Button>
  </div>
)}

<Table>
  <TableCaption>Showing the 5 most recent transactions of 248.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>
        <Checkbox checked={allSelected} onCheckedChange={toggleAll} aria-label="Select all rows" />
      </TableHead>
      <TableHead>Type</TableHead>
      <TableHead>Detail</TableHead>
      <TableHead className="text-end" aria-sort={sortDir === "asc" ? "ascending" : sortDir === "desc" ? "descending" : "none"}>
        <Button type="button" variant="ghost" size="xs" onClick={toggleSort}>Amount</Button>
      </TableHead>
      <TableHead className="text-end">Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow data-state={selected.has(row.id) ? "selected" : undefined}>
      <TableCell>
        <Checkbox checked={selected.has(row.id)} onCheckedChange={(v) => toggleRow(row.id, !!v)} aria-label={\`Select \${row.detail}\`} />
      </TableCell>
      <TableCell>Deposit</TableCell>
      <TableCell className="text-muted-foreground">Card ···· 4242</TableCell>
      <TableCell className="type-number-base text-end text-foreground">+$250.00</TableCell>
      <TableCell className="text-end">
        <Badge variant="success">Completed</Badge>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    },
    {
      kind: "install",
      id: "installation",
      title: "Installation",
    },
    {
      kind: "showcase",
      id: "states",
      title: "States",
      description:
        "Selected first: a selected row is more than the hover fill: it keeps bg-muted, reads in the nav weight and draws a hairline in the action ink around the whole row, so selected never reads as merely hovered. Then the three states every table that fetches its rows will meet. The header stays put in all of them, so the columns never shift when data lands. Loading is skeleton rows that take each cell's own typography, so they are exactly as tall as real rows; empty says what will appear and offers one way in; a failed load says what happened and offers a retry.",
      label: "Selected, loading, empty, error",
      render: <TableStatesShowcase />,
      source: `// Selected: TanStack-style data-state (or aria-selected) — fill, nav weight and ring come with it.
<TableRow data-state="selected">…</TableRow>

// Loading: same header, skeleton cells in each cell's own type, aria-busy on the table.
<Table aria-busy="true" aria-label="Transactions, loading">
  <TableHeader>…</TableHeader>
  <TableBody>
    {SKELETON_ROWS.map((key) => (
      <TableRow key={key}>
        <TableCell><Checkbox disabled aria-label="Select row" /></TableCell>
        <TableCell><Skeleton className="h-(--lh) w-28" /></TableCell>
        <TableCell><Skeleton className="h-(--lh) w-36" /></TableCell>
        <TableCell className="type-number-base"><Skeleton className="ms-auto h-(--lh) w-20" /></TableCell>
        <TableCell className="text-end">
          {/* A Badge's optical box with nothing in it */}
          <Skeleton as="span" className="optical optical-xs optical-rounded type-label w-20 align-middle" />
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>

// Empty: one row spanning every column.
<TableRow>
  <TableCell colSpan={5} className="whitespace-normal">
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon"><Icon icon={ReceiptText} size="md" tone="muted" /></EmptyMedia>
        <EmptyTitle>No transactions yet</EmptyTitle>
        <EmptyDescription>Deposits, pack purchases and sales show up here the moment they settle.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button size="sm">Make a deposit</Button></EmptyContent>
    </Empty>
  </TableCell>
</TableRow>

// Error: what happened, and the next step.
<TableRow>
  <TableCell colSpan={5} className="whitespace-normal">
    <Alert variant="destructive">
      <Icon icon={XCircle} size="md" tone="inherit" />
      <AlertTitle>Transactions didn't load</AlertTitle>
      <AlertDescription>
        The connection dropped before the list arrived. Your balance is unaffected — try again, or check back in a minute.
      </AlertDescription>
      <AlertAction><Button variant="secondary" size="sm" onClick={refetch}>Try again</Button></AlertAction>
    </Alert>
  </TableCell>
</TableRow>`,
    },
    {
      kind: "snippet",
      id: "usage",
      title: "Usage",
      description:
        "A single transaction row: the shape the Preview specimen is built from.",
      language: "tsx",
      code: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

<Table>
  <TableCaption>Showing 5 of 248 transactions.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Type</TableHead>
      <TableHead className="text-end">Amount</TableHead>
      <TableHead className="text-end">Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Deposit</TableCell>
      <TableCell className="type-number-base text-end text-foreground">
        +$250.00
      </TableCell>
      <TableCell className="text-end">
        <Badge variant="success">Completed</Badge>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    },
    {
      kind: "showcase",
      id: "examples",
      title: "Examples",
      description:
        "Direction is carried by the sign on the number and the arrow glyph. Both directions stay text-foreground: money arriving is not a signal, so it takes no hue. Never red for outgoing, because a purchase is not harm, and never green for incoming, because a sale is not a state.",
      label: "Money direction",
      render: (
        <Note tone="action" title="Direction is the sign, not a colour">
          A <Code>+</Code> or <Code>−</Code> and the arrow glyph carry the
          direction; both amounts are plain <Code>text-foreground</Code>. The
          Preview specimen above is the worked example.
        </Note>
      ),
      source: `<Note tone="action" title="Direction is the sign, not a colour">
  A <Code>+</Code> or <Code>−</Code> and the arrow glyph carry the direction;
  both amounts are plain <Code>text-foreground</Code>.
</Note>`,
    },
    {
      kind: "disclosure",
      id: "data-table",
      title: "Data table",
      description:
        "Sorting, filtering, selection and pagination composed over Table. shadcn ships this as a recipe rather than a file, because the interesting part is always the column definitions, and those belong to whatever is being listed. The full pattern lives at components/ds/data-table-demo.tsx and is reproduced here rather than mounted live: it carries its own React state (sorting, filters, row selection), and a documentation spec is plain data rendered by a server component, so this page shows its source and its API instead of a second, stateful copy.",
      blocks: [
        {
          label: "The pattern",
          body: (
            <CodeBlock
              code={DATA_TABLE_SOURCE}
              language="tsx"
            />
          ),
        },
        {
          body: (
            <Note title="TanStack Table is pinned to v8, on purpose">
              Data Table is the one shadcn entry that is not a file you own:
              it is a recipe driving <Code>@tanstack/react-table</Code>, a
              separate library on its own release schedule. That library has a
              v9 which is a full API rewrite, and under it not one line of
              shadcn&rsquo;s published example compiles. So the dependency is
              pinned to v8: the version their docs are written against, which
              means the code on their site pastes in here and works. Treat the
              pin as load-bearing.
            </Note>
          ),
        },
        {
          body: (
            <Note title="The two states a table demo always skips">
              Filter <Code>DataTableDemo</Code> down to nothing and it renders
              an <Code>Empty</Code> with a way back out, not a blank
              rectangle. Passing <Code>loading</Code> renders skeleton rows
              carrying the same cell count, padding and height as real ones,
              so nothing moves when the data lands. A generic grey block would
              be a layout jump, which is worse than the spinner it was meant
              to avoid.
            </Note>
          ),
        },
        {
          label: "API",
          body: (
            <Meta
              items={[
                {
                  k: "useReactTable",
                  v: "The hook. Feed it data, columns and one get*RowModel per feature you want: core, sorted, filtered, paginated.",
                },
                {
                  k: "flexRender",
                  v: "Renders a header or cell definition, whether it is a string, a component or a function.",
                },
                {
                  k: "getRowId",
                  v: "Give it a stable id from your data. Without it selection is keyed by array index, and breaks the moment anything sorts.",
                },
                {
                  k: "state + on…Change",
                  v: "Always a pair. A controlled slice handed in without its writer is read once and then ignored: the filter box types fine and never filters.",
                },
                {
                  k: "aria-sort",
                  v: "On the TableHead, not on the button. The trigger inside it is a real <button> so sorting is reachable by keyboard.",
                },
                {
                  k: '"use no memo"',
                  v: "TanStack's own opt-out from the React Compiler: useReactTable() returns methods that read mutable state on the table instance rather than derive from props, which the compiler cannot see and would otherwise memoise into staleness.",
                },
              ]}
            />
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "api",
      title: "API reference",
      description:
        "Every piece forwards its remaining props to the native element it renders. None carry a variant or size axis: Table is plain semantic HTML with fixed styling, and any visual differentiation (right-aligned numeric columns, row selection) is expressed through className or data-state on the call site.",
      blocks: [
        {
          label: "Table",
          body: (
            <Meta
              items={[
                {
                  k: "(root)",
                  v: "Renders a <table> inside a relative, full-width, horizontally scrolling <div data-slot=\"table-container\">. ...props forwards to the <table> element.",
                },
              ]}
            />
          ),
        },
        {
          label: "TableHeader / TableBody / TableFooter",
          body: (
            <Meta
              items={[
                { k: "TableHeader", v: "<thead>, with no rule under it. The header is set apart by type-label in the muted grey." },
                { k: "TableBody", v: "<tbody>. No row rules: a hovered, selected or expanded (a cell holding [aria-expanded=true]) row fills its cells bg-muted, rounded-s-lg on the first cell and rounded-e-lg on the last, logical, so RTL rounds the other ends, and the container's own radius since the fill reaches its edge. A selected row also turns its cells' transparent hairlines action-ink, a ring around the whole row that costs no layout." },
                {
                  k: "TableFooter",
                  v: "<tfoot>, exported but not used by the Preview or Data Table specimens above. Its cells fill bg-muted in type-nav, rounded at the row ends, for a totals row.",
                },
              ]}
            />
          ),
        },
        {
          label: "TableRow",
          body: (
            <Meta
              items={[
                {
                  k: "(styling)",
                  v: "<tr> with no border of its own. data-state=\"selected\" (TanStack-style) or aria-selected marks it selected: the row gets data-selected and the nav weight (type-nav), and TableBody draws the fill and the action-ink ring on its cells so both can round at the row ends.",
                },
              ]}
            />
          ),
        },
        {
          label: "TableHead / TableCell",
          body: (
            <Meta
              items={[
                {
                  k: "TableHead",
                  v: "<th>, the same optical box as a cell (14/20, so a heading and its column's values start on one edge), text-start and vertically centred, with the label itself in type-label (12px, uppercase) and the muted grey. Pass className=\"text-end\" on numeric columns, paired with type-number-base on the cell.",
                },
                {
                  k: "TableCell",
                  v: "<td>, top-aligned with whitespace-nowrap: an optical-lg box (40px on one line, the text clearing the side by what it clears the top) with a transparent 1px hairline taken out of its padding by optical-bordered, which is what the selected ring colours. Both TableHead and TableCell drop their end padding when they contain a checkbox ([&:has([role=checkbox])]:pe-0), pass no padding classes yourself.",
                },
              ]}
            />
          ),
        },
        {
          label: "TableCaption",
          body: (
            <p className="type-small text-muted-foreground">
              <Code>{"<caption>"}</Code>, muted and set below the table. Say
              what the table is showing and out of how many: the Preview
              specimen&rsquo;s &ldquo;Showing the 5 most recent transactions
              of 248&rdquo; is the pattern.
            </p>
          ),
        },
      ],
    },
    {
      kind: "disclosure",
      id: "accessibility",
      title: "Accessibility",
      description:
        "Table renders real HTML table elements, so most semantics come from the browser rather than from added ARIA.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                {
                  k: "Structure",
                  v: "A native <table>/<thead>/<tbody>/<tr>/<th>/<td>, so row and column relationships, and header association, are exposed by the accessibility tree without any role attributes added by this component.",
                },
                {
                  k: "Caption",
                  v: "TableCaption renders a real <caption>, announced as the table's accessible description: say what it shows and out of how many, as text, not only visually.",
                },
                {
                  k: "aria-sort",
                  v: "Not set by Table itself. When a column is sortable (the Data Table pattern), aria-sort belongs on the TableHead, and the sort trigger inside it is a real <button> rather than a click handler on the <th>, so it is reachable and announced as a control.",
                },
                {
                  k: "data-state=\"selected\"",
                  v: "Visual only. It gives the row the fill, the nav weight and the action-ink ring but sets no aria-selected: a caller that needs the selection announced must add aria-selected itself (which draws the same look) (the Data Table pattern's checkbox column is what actually carries the selection state to assistive tech).",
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
      description:
        "Table itself places no element in the tab sequence. Keyboard behaviour comes entirely from whatever interactive elements a caller puts inside a cell or header.",
      blocks: [
        {
          body: (
            <Meta
              items={[
                { k: "Table alone", v: "No keyboard interaction of its own. In the Preview, Tab reaches what the caller placed in it: the select-all checkbox, the Amount sort button, then each row's checkbox." },
                {
                  k: "Data Table pattern",
                  v: "Tab reaches the filter input, each column's sort button, the row checkboxes and the Previous/Next buttons in document order. Space/Enter on a sort button toggles that column's sort direction; Space toggles a checkbox.",
                },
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
      blocks: [
        {
          body: (
            <p className="type-small text-muted-foreground">
              Table wraps itself in <Code>{"<div data-slot=\"table-container\" className=\"relative w-full overflow-x-auto rounded-lg\">"}</Code>:
              every table scrolls horizontally on its own rather than
              overflowing the page, with no extra wrapper required at the call
              site.
            </p>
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
