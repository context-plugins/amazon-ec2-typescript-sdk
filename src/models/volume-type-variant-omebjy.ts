import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The target EBS volume type of the volume. For more information, see Amazon EBS volume types in
 * the Amazon EBS User Guide. Default: The existing type is retained.
 */
export const VolumeTypeVariantOmebjy = {
  Standard: "standard",
  Io1: "io1",
  Io2: "io2",
  Gp2: "gp2",
  Sc1: "sc1",
  St1: "st1",
  Gp3: "gp3",
} as const;
export type VolumeTypeVariantOmebjy =
  | (typeof VolumeTypeVariantOmebjy)[keyof typeof VolumeTypeVariantOmebjy]
  | (string & {});

export const volumeTypeVariantOmebjySchema: EnumSchema<VolumeTypeVariantOmebjy> =
  s.enumOf<VolumeTypeVariantOmebjy>(VolumeTypeVariantOmebjy);
