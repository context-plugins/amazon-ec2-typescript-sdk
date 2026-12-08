import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMeteringPolicySchema,
  type TransitGatewayMeteringPolicy,
} from "./transit-gateway-metering-policy.js";

export type DescribeTransitGatewayMeteringPoliciesResult = {
  /** Information about the transit gateway metering policies. */
  transitGatewayMeteringPolicies?: TransitGatewayMeteringPolicy[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayMeteringPoliciesResultSchema: Schema<DescribeTransitGatewayMeteringPoliciesResult> =
  s.object<DescribeTransitGatewayMeteringPoliciesResult>(
    {
      transitGatewayMeteringPolicies: s.optional(s.array(s.lazy(() => transitGatewayMeteringPolicySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayMeteringPolicies: "TransitGatewayMeteringPolicies",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
