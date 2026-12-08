import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The original EBS volume type of the volume. */
export const OriginalVolumeType = {
  Standard: "standard",
  Io1: "io1",
  Io2: "io2",
  Gp2: "gp2",
  Sc1: "sc1",
  St1: "st1",
  Gp3: "gp3",
} as const;
export type OriginalVolumeType = (typeof OriginalVolumeType)[keyof typeof OriginalVolumeType] | (string & {});

export const originalVolumeTypeSchema: EnumSchema<OriginalVolumeType> =
  s.enumOf<OriginalVolumeType>(OriginalVolumeType);
