import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localGatewayRouteTableSchema, type LocalGatewayRouteTable } from "./local-gateway-route-table.js";

export type DescribeLocalGatewayRouteTablesResult = {
  /** Information about the local gateway route tables. */
  localGatewayRouteTables?: LocalGatewayRouteTable[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLocalGatewayRouteTablesResultSchema: Schema<DescribeLocalGatewayRouteTablesResult> =
  s.object<DescribeLocalGatewayRouteTablesResult>(
    {
      localGatewayRouteTables: s.optional(s.array(s.lazy(() => localGatewayRouteTableSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        localGatewayRouteTables: "LocalGatewayRouteTables",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
