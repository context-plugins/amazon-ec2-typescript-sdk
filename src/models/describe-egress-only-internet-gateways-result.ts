import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  egressOnlyInternetGatewaySchema,
  type EgressOnlyInternetGateway,
} from "./egress-only-internet-gateway.js";

export type DescribeEgressOnlyInternetGatewaysResult = {
  /** Information about the egress-only internet gateways. */
  egressOnlyInternetGateways?: EgressOnlyInternetGateway[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEgressOnlyInternetGatewaysResultSchema: Schema<DescribeEgressOnlyInternetGatewaysResult> =
  s.object<DescribeEgressOnlyInternetGatewaysResult>(
    {
      egressOnlyInternetGateways: s.optional(s.array(s.lazy(() => egressOnlyInternetGatewaySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        egressOnlyInternetGateways: "EgressOnlyInternetGateways",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
