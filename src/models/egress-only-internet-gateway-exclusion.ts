import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to exclude egress-only internet gateway traffic from encryption enforcement.
 */
export const EgressOnlyInternetGatewayExclusion = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type EgressOnlyInternetGatewayExclusion =
  | (typeof EgressOnlyInternetGatewayExclusion)[keyof typeof EgressOnlyInternetGatewayExclusion]
  | (string & {});

export const egressOnlyInternetGatewayExclusionSchema: EnumSchema<EgressOnlyInternetGatewayExclusion> =
  s.enumOf<EgressOnlyInternetGatewayExclusion>(EgressOnlyInternetGatewayExclusion);
