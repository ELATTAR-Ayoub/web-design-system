import { cn } from "@/lib/utils";

/* The type list from the reading system: each role at the size it renders,
   with its size, line height, weight and tracking. Values are the ones
   styles/tokens.css and styles/typeset.css declare. */

export type TypesetRole = {
  name: string;
  cls: string;
  spec: string[];
  /** The face; Geist unless stated. */
  face?: string;
  sample: string;
  tone?: "muted";
  group: "page" | "extra";
};

export const TYPESET_ROLES: TypesetRole[] = [
  { name: "Page title", cls: "type-title", spec: ["48/52 · 400", "-0.02em"], face: "Geist Serif", sample: "How the blockers are ranked", group: "page" },
  { name: "Display", cls: "type-display", spec: ["48/52 · 600", "-0.035em"], sample: "80 of 100", group: "page" },
  { name: "H1", cls: "type-h1", spec: ["36/40 · 600", "-0.03em"], sample: "Marketplace listing", group: "page" },
  { name: "H2", cls: "type-h2", spec: ["30/36 · 600", "-0.025em"], sample: "Six stages, ten hand-overs", group: "page" },
  { name: "H3", cls: "type-h3", spec: ["24/32 · 600", "Section heading"], sample: "The top blocker scores 80 of 100", group: "page" },
  { name: "H4", cls: "type-h4", spec: ["20/28 · 600", "-0.015em"], sample: "Possible root causes", group: "page" },
  { name: "Lead", cls: "type-lead", spec: ["20/28 · 400", "Muted"], sample: "Every blocker gets a score out of 100.", tone: "muted", group: "page" },
  { name: "Large", cls: "type-h5", spec: ["18/28 · 600", "type-h5"], sample: "Business harm", group: "page" },
  { name: "Body", cls: "type-body", spec: ["16/28 · 400"], sample: "Each line is checked again: does it state this problem, and does it happen to the person now?", group: "page" },
  { name: "Small", cls: "type-small", spec: ["14/20 · 400"], sample: "Trouble exporting campaign data", group: "page" },
  { name: "XSmall", cls: "type-xsmall", spec: ["12/16 · 400", "The floor"], sample: "Source: run svc-2026-11-24-V05, stage R4", tone: "muted", group: "page" },
  { name: "Label", cls: "type-label", spec: ["12/16 · 500", "Upper · 0.05em"], sample: "Value stream · V05", tone: "muted", group: "page" },

  { name: "Nav", cls: "type-nav", spec: ["14/20 · 500"], sample: "Blocker details", group: "extra" },
  { name: "Control", cls: "type-control", spec: ["14/20 · 500", "12/16 xs · 16/24 lg, xl"], sample: "Save changes", group: "extra" },
  { name: "CTA", cls: "type-cta", spec: ["14/20 · 600"], sample: "Run the pipeline", group: "extra" },
  { name: "Identifier", cls: "type-identifier", spec: ["12/16 · 500", "0.04em · tabular"], sample: "W14 · V05 · R4", group: "extra" },
  { name: "Code", cls: "type-code", spec: ["12/20 · 400"], face: "Monospace (code samples only)", sample: "bg-action text-action-foreground", group: "extra" },
  { name: "Number sm", cls: "type-number-sm", spec: ["14/20 · 500", "Tabular"], sample: "1,284", group: "extra" },
  { name: "Number base", cls: "type-number-base", spec: ["16/24 · 600", "Tabular"], sample: "1,284", group: "extra" },
  { name: "Number md", cls: "type-number-md", spec: ["24/32 · 600", "-0.02em"], sample: "35 pts", group: "extra" },
  { name: "Number lg", cls: "type-number-lg", spec: ["36/40 · 600", "-0.03em"], sample: "100", group: "extra" },
  { name: "Number xl", cls: "type-number-xl", spec: ["72/72 · 600", "-0.05em"], sample: "80", group: "extra" },
];

export function TypesetCatalog({ group = "page" }: { group?: TypesetRole["group"] }) {
  return (
    <div data-testid={`typeset-group-${group}`} className="flex flex-col gap-2">
      {TYPESET_ROLES.filter((role) => role.group === group).map((role) => (
        <div
          key={role.cls}
          data-testid="typeset-role"
          data-role={role.cls.replace(/^type-/, "")}
          className="grid items-baseline gap-2 rounded-xl bg-muted p-5 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-5"
        >
          <div className="flex flex-col gap-1">
            <b className="type-nav text-foreground">{role.name}</b>
            <span className="type-xsmall text-muted-foreground">{role.face ?? "Geist"}</span>
            {role.spec.map((line) => (
              <span key={line} className="type-xsmall text-muted-foreground">
                {line}
              </span>
            ))}
          </div>
          <p
            className={cn(
              role.cls,
              "min-w-0 wrap-anywhere",
              role.tone === "muted" ? "text-muted-foreground" : "text-foreground",
            )}
          >
            {role.sample}
          </p>
        </div>
      ))}
    </div>
  );
}
