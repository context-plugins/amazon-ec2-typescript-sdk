import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPolicyTableSchema,
  type TransitGatewayPolicyTable,
} from "./transit-gateway-policy-table.js";

export type DescribeTransitGatewayPolicyTablesResult = {
  /** Describes the transit gateway policy tables. */
  transitGatewayPolicyTables?: TransitGatewayPolicyTable[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayPolicyTablesResultSchema: Schema<DescribeTransitGatewayPolicyTablesResult> =
  s.object<DescribeTransitGatewayPolicyTablesResult>(
    {
      transitGatewayPolicyTables: s.optional(s.array(s.lazy(() => transitGatewayPolicyTableSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayPolicyTables: "TransitGatewayPolicyTables",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
