import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude NAT gateway traffic from encryption enforcement. */
export const NatGatewayExclusion = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type NatGatewayExclusion =
  | (typeof NatGatewayExclusion)[keyof typeof NatGatewayExclusion]
  | (string & {});

export const natGatewayExclusionSchema: EnumSchema<NatGatewayExclusion> =
  s.enumOf<NatGatewayExclusion>(NatGatewayExclusion);
