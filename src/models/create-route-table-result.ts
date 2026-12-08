import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeTableSchema, type RouteTable } from "./route-table.js";

export type CreateRouteTableResult = {
  routeTable?: RouteTable;
  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a
   * client token was provided in the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRouteTableResultSchema: Schema<CreateRouteTableResult> = s.object<CreateRouteTableResult>(
  {
    routeTable: s.optional(s.lazy(() => routeTableSchema)),
    clientToken: s.optional(s.string()),
    _keysMap: {
      routeTable: "RouteTable",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
