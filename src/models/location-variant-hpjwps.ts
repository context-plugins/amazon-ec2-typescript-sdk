import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Only supported for instances in Local Zones. If the source instance is not in a Local Zone, omit
 * this parameter. To create local snapshots in the same Local Zone as the source instance, specify
 * local. To create regional snapshots in the parent Region of the Local Zone, specify regional or
 * omit this parameter. Default value: regional
 */
export const LocationVariantHpjwps = {
  Regional: "regional",
  Local: "local",
} as const;
export type LocationVariantHpjwps =
  | (typeof LocationVariantHpjwps)[keyof typeof LocationVariantHpjwps]
  | (string & {});

export const locationVariantHpjwpsSchema: EnumSchema<LocationVariantHpjwps> =
  s.enumOf<LocationVariantHpjwps>(LocationVariantHpjwps);
