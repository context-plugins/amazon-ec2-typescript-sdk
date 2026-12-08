import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteTableSchema,
  type TransitGatewayRouteTable,
} from "./transit-gateway-route-table.js";

export type DescribeTransitGatewayRouteTablesResult = {
  /** Information about the transit gateway route tables. */
  transitGatewayRouteTables?: TransitGatewayRouteTable[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayRouteTablesResultSchema: Schema<DescribeTransitGatewayRouteTablesResult> =
  s.object<DescribeTransitGatewayRouteTablesResult>(
    {
      transitGatewayRouteTables: s.optional(s.array(s.lazy(() => transitGatewayRouteTableSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayRouteTables: "TransitGatewayRouteTables",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
