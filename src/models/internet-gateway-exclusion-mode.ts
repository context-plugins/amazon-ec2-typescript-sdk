import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The exclusion mode for internet gateway traffic. allow-bidirectional: Allow all internet traffic
 * to and from the excluded VPCs and subnets. allow-egress: Allow outbound internet traffic from the
 * excluded VPCs and subnets. Block inbound internet traffic to the excluded VPCs and subnets. Only
 * applies when VPC Block Public Access is set to Bidirectional.
 */
export const InternetGatewayExclusionMode = {
  AllowBidirectional: "allow-bidirectional",
  AllowEgress: "allow-egress",
} as const;
export type InternetGatewayExclusionMode =
  | (typeof InternetGatewayExclusionMode)[keyof typeof InternetGatewayExclusionMode]
  | (string & {});

export const internetGatewayExclusionModeSchema: EnumSchema<InternetGatewayExclusionMode> =
  s.enumOf<InternetGatewayExclusionMode>(InternetGatewayExclusionMode);
