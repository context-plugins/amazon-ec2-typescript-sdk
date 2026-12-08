import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For regional NAT gateways only: Indicates whether Amazon Web Services automatically allocates
 * additional Elastic IP addresses (EIPs) in an AZ when the NAT gateway needs more ports due to
 * increased concurrent connections to a single destination from that AZ. For more information, see
 * Regional NAT gateways for automatic multi-AZ expansion in the Amazon VPC User Guide.
 */
export const AutoScalingIps = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type AutoScalingIps = (typeof AutoScalingIps)[keyof typeof AutoScalingIps] | (string & {});

export const autoScalingIpsSchema: EnumSchema<AutoScalingIps> = s.enumOf<AutoScalingIps>(AutoScalingIps);
