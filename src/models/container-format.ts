import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The container format used to combine disk images with metadata (such as OVF). If absent, only the
 * disk image is exported.
 */
export const ContainerFormat = {
  Ova: "ova",
} as const;
export type ContainerFormat = (typeof ContainerFormat)[keyof typeof ContainerFormat] | (string & {});

export const containerFormatSchema: EnumSchema<ContainerFormat> = s.enumOf<ContainerFormat>(ContainerFormat);
