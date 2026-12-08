import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The exclusion configuration for VPC peering connection resource. */
export const VpcPeering = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type VpcPeering = (typeof VpcPeering)[keyof typeof VpcPeering] | (string & {});

export const vpcPeeringSchema: EnumSchema<VpcPeering> = s.enumOf<VpcPeering>(VpcPeering);
