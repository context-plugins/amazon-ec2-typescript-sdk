import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For regional NAT gateways only: Indicates whether Amazon Web Services automatically manages AZ
 * coverage. When enabled, the NAT gateway associates EIPs in all AZs where your VPC has subnets to
 * handle outbound NAT traffic, expands to new AZs when you create subnets there, and retracts from
 * AZs where you've removed all subnets. When disabled, you must manually manage which AZs the NAT
 * gateway supports and their corresponding EIPs. A regional NAT gateway is a single NAT Gateway
 * that works across multiple availability zones (AZs) in your VPC, providing redundancy,
 * scalability and availability acros
 */
export const AutoProvisionZones = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type AutoProvisionZones = (typeof AutoProvisionZones)[keyof typeof AutoProvisionZones] | (string & {});

export const autoProvisionZonesSchema: EnumSchema<AutoProvisionZones> =
  s.enumOf<AutoProvisionZones>(AutoProvisionZones);
