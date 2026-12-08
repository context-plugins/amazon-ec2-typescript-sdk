import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transitGatewaySchema, type TransitGateway } from "./transit-gateway.js";

export type DescribeTransitGatewaysResult = {
  /** Information about the transit gateways. */
  transitGateways?: TransitGateway[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewaysResultSchema: Schema<DescribeTransitGatewaysResult> =
  s.object<DescribeTransitGatewaysResult>(
    {
      transitGateways: s.optional(s.array(s.lazy(() => transitGatewaySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGateways: "TransitGateways",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
