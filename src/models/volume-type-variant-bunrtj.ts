import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The volume type for the volume copy. If not specified, the volume type defaults to gp2. */
export const VolumeTypeVariantBunrtj = {
  Standard: "standard",
  Io1: "io1",
  Io2: "io2",
  Gp2: "gp2",
  Sc1: "sc1",
  St1: "st1",
  Gp3: "gp3",
} as const;
export type VolumeTypeVariantBunrtj =
  | (typeof VolumeTypeVariantBunrtj)[keyof typeof VolumeTypeVariantBunrtj]
  | (string & {});

export const volumeTypeVariantBunrtjSchema: EnumSchema<VolumeTypeVariantBunrtj> =
  s.enumOf<VolumeTypeVariantBunrtj>(VolumeTypeVariantBunrtj);
