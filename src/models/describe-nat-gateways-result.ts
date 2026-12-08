import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { natGatewaySchema, type NatGateway } from "./nat-gateway.js";

export type DescribeNatGatewaysResult = {
  /** Information about the NAT gateways. */
  natGateways?: NatGateway[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNatGatewaysResultSchema: Schema<DescribeNatGatewaysResult> =
  s.object<DescribeNatGatewaysResult>(
    {
      natGateways: s.optional(s.array(s.lazy(() => natGatewaySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        natGateways: "NatGateways",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
