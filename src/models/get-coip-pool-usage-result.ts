import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coipAddressUsageSchema, type CoipAddressUsage } from "./coip-address-usage.js";

export type GetCoipPoolUsageResult = {
  /** The ID of the customer-owned address pool. */
  coipPoolId?: string;
  /** Information about the address usage. */
  coipAddressUsages?: CoipAddressUsage[];
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId?: string;
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCoipPoolUsageResultSchema: Schema<GetCoipPoolUsageResult> = s.object<GetCoipPoolUsageResult>(
  {
    coipPoolId: s.optional(s.string()),
    coipAddressUsages: s.optional(s.array(s.lazy(() => coipAddressUsageSchema))),
    localGatewayRouteTableId: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      coipPoolId: "CoipPoolId",
      coipAddressUsages: "CoipAddressUsages",
      localGatewayRouteTableId: "LocalGatewayRouteTableId",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
