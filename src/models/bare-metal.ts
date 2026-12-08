import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether bare metal instance types must be included, excluded, or required. To include
 * bare metal instance types, specify included. To require only bare metal instance types, specify
 * required. To exclude bare metal instance types, specify excluded. Default: excluded
 */
export const BareMetal = {
  Included: "included",
  Required: "required",
  Excluded: "excluded",
} as const;
export type BareMetal = (typeof BareMetal)[keyof typeof BareMetal] | (string & {});

export const bareMetalSchema: EnumSchema<BareMetal> = s.enumOf<BareMetal>(BareMetal);
