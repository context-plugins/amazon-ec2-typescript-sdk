import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The exclusion configuration for Lambda service. */
export const Lambda = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type Lambda = (typeof Lambda)[keyof typeof Lambda] | (string & {});

export const lambdaSchema: EnumSchema<Lambda> = s.enumOf<Lambda>(Lambda);
