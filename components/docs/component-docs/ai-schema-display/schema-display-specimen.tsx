"use client";

import { SchemaDisplay } from "@/components/ai-elements/schema-display";
import { Panel, StateCell, StateGrid } from "@/components/ds/kit";

const PARAMETERS = [
  { description: "The order to update", location: "path" as const, name: "orderId", required: true, type: "string" },
  { description: "Send the customer an email", location: "query" as const, name: "notify", type: "boolean" },
];

const REQUEST_BODY = [
  { name: "status", required: true, type: "string", description: "pending, shipped or cancelled" },
  {
    name: "address",
    type: "object",
    properties: [
      { name: "city", required: true, type: "string" },
      { name: "postcode", type: "string" },
    ],
  },
  { name: "tags", type: "array", items: { name: "tag", type: "string" } },
];

const RESPONSE_BODY = [
  { name: "id", required: true, type: "string" },
  { name: "updatedAt", type: "string", description: "ISO 8601 timestamp" },
];

export function SchemaDisplayPreview() {
  return (
    <Panel flush label="SchemaDisplay" note="PATCH with parameters, nested body, response">
      <SchemaDisplay
        className="rounded-none"
        description="Update the status or address of an order."
        method="PATCH"
        parameters={PARAMETERS}
        path="/orders/{orderId}"
        requestBody={REQUEST_BODY}
        responseBody={RESPONSE_BODY}
      />
    </Panel>
  );
}

export function SchemaDisplayStateGrid() {
  return (
    <StateGrid cols={3}>
      <StateCell label="GET" note="secondary: a method is not a state">
        <SchemaDisplay className="w-full" method="GET" path="/orders/{orderId}" />
      </StateCell>
      <StateCell label="POST" note="secondary, same as GET">
        <SchemaDisplay className="w-full" method="POST" path="/orders" />
      </StateCell>
      <StateCell label="PUT / PATCH" note="secondary as well">
        <SchemaDisplay className="w-full" method="PATCH" path="/orders/{orderId}" />
      </StateCell>
      <StateCell label="DELETE" note="destructive: the one method that harms">
        <SchemaDisplay className="w-full" method="DELETE" path="/orders/{orderId}" />
      </StateCell>
      <StateCell label="loading" note="loading: rows hold their place as skeletons">
        <SchemaDisplay className="w-full" loading method="GET" path="/orders/{orderId}" />
      </StateCell>
      <StateCell label="empty" note="no parameters or bodies: header only">
        <SchemaDisplay className="w-full" description="Health check." method="GET" path="/health" />
      </StateCell>
    </StateGrid>
  );
}
