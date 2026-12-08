import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Only supported for volumes in Local Zones. If the source volume is not in a Local Zone, omit this
 * parameter. To create a local snapshot in the same Local Zone as the source volume, specify local.
 * To create a regional snapshot in the parent Region of the Local Zone, specify regional or omit
 * this parameter. Default value: regional
 */
export const Location = {
  Regional: "regional",
  Local: "local",
} as const;
export type Location = (typeof Location)[keyof typeof Location] | (string & {});

export const locationSchema: EnumSchema<Location> = s.enumOf<Location>(Location);
