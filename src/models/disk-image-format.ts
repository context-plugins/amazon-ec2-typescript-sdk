import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The disk image format. */
export const DiskImageFormat = {
  Vmdk: "VMDK",
  Raw: "RAW",
  Vhd: "VHD",
} as const;
export type DiskImageFormat = (typeof DiskImageFormat)[keyof typeof DiskImageFormat] | (string & {});

export const diskImageFormatSchema: EnumSchema<DiskImageFormat> = s.enumOf<DiskImageFormat>(DiskImageFormat);
