import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The disk image format for the exported image. */
export const DiskImageFormatExportImageResult = {
  Vmdk: "VMDK",
  Raw: "RAW",
  Vhd: "VHD",
} as const;
export type DiskImageFormatExportImageResult =
  | (typeof DiskImageFormatExportImageResult)[keyof typeof DiskImageFormatExportImageResult]
  | (string & {});

export const diskImageFormatExportImageResultSchema: EnumSchema<DiskImageFormatExportImageResult> =
  s.enumOf<DiskImageFormatExportImageResult>(DiskImageFormatExportImageResult);
