import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The volume type. */
export const VolumeTypeVariantAyetfp = {
  Standard: "standard",
  Io1: "io1",
  Io2: "io2",
  Gp2: "gp2",
  Sc1: "sc1",
  St1: "st1",
  Gp3: "gp3",
} as const;
export type VolumeTypeVariantAyetfp =
  | (typeof VolumeTypeVariantAyetfp)[keyof typeof VolumeTypeVariantAyetfp]
  | (string & {});

export const volumeTypeVariantAyetfpSchema: EnumSchema<VolumeTypeVariantAyetfp> =
  s.enumOf<VolumeTypeVariantAyetfp>(VolumeTypeVariantAyetfp);
