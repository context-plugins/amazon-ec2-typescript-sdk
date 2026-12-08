import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of image. */
export const ImageType = {
  Machine: "machine",
  Kernel: "kernel",
  Ramdisk: "ramdisk",
} as const;
export type ImageType = (typeof ImageType)[keyof typeof ImageType] | (string & {});

export const imageTypeSchema: EnumSchema<ImageType> = s.enumOf<ImageType>(ImageType);
