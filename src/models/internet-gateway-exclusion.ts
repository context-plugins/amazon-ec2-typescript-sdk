import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude internet gateway traffic from encryption enforcement. */
export const InternetGatewayExclusion = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type InternetGatewayExclusion =
  | (typeof InternetGatewayExclusion)[keyof typeof InternetGatewayExclusion]
  | (string & {});

export const internetGatewayExclusionSchema: EnumSchema<InternetGatewayExclusion> =
  s.enumOf<InternetGatewayExclusion>(InternetGatewayExclusion);
