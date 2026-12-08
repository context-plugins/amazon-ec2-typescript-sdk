import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastDomainSchema,
  type TransitGatewayMulticastDomain,
} from "./transit-gateway-multicast-domain.js";

export type DescribeTransitGatewayMulticastDomainsResult = {
  /** Information about the transit gateway multicast domains. */
  transitGatewayMulticastDomains?: TransitGatewayMulticastDomain[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayMulticastDomainsResultSchema: Schema<DescribeTransitGatewayMulticastDomainsResult> =
  s.object<DescribeTransitGatewayMulticastDomainsResult>(
    {
      transitGatewayMulticastDomains: s.optional(s.array(s.lazy(() => transitGatewayMulticastDomainSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayMulticastDomains: "TransitGatewayMulticastDomains",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
