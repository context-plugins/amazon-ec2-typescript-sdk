import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The volume type. For more information, see Amazon EBS volume types in the Amazon EBS User Guide.
 */
export const VolumeType = {
  Standard: "standard",
  Io1: "io1",
  Io2: "io2",
  Gp2: "gp2",
  Sc1: "sc1",
  St1: "st1",
  Gp3: "gp3",
} as const;
export type VolumeType = (typeof VolumeType)[keyof typeof VolumeType] | (string & {});

export const volumeTypeSchema: EnumSchema<VolumeType> = s.enumOf<VolumeType>(VolumeType);
