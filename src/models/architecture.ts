import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The architecture of the image. */
export const Architecture = {
  I386: "i386",
  X8664: "x86_64",
  Arm64: "arm64",
  X8664Mac: "x86_64_mac",
  Arm64Mac: "arm64_mac",
} as const;
export type Architecture = (typeof Architecture)[keyof typeof Architecture] | (string & {});

export const architectureSchema: EnumSchema<Architecture> = s.enumOf<Architecture>(Architecture);
