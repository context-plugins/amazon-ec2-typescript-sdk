import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude virtual private gateway traffic from encryption enforcement. */
export const VirtualPrivateGatewayExclusion = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type VirtualPrivateGatewayExclusion =
  | (typeof VirtualPrivateGatewayExclusion)[keyof typeof VirtualPrivateGatewayExclusion]
  | (string & {});

export const virtualPrivateGatewayExclusionSchema: EnumSchema<VirtualPrivateGatewayExclusion> =
  s.enumOf<VirtualPrivateGatewayExclusion>(VirtualPrivateGatewayExclusion);
