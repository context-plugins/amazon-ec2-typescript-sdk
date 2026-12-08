import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeTableSchema, type RouteTable } from "./route-table.js";

export type DescribeRouteTablesResult = {
  /** Information about the route tables. */
  routeTables?: RouteTable[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRouteTablesResultSchema: Schema<DescribeRouteTablesResult> =
  s.object<DescribeRouteTablesResult>(
    {
      routeTables: s.optional(s.array(s.lazy(() => routeTableSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routeTables: "RouteTables",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
