import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ArchitectureType = {
  I386: "i386",
  X8664: "x86_64",
  Arm64: "arm64",
  X8664Mac: "x86_64_mac",
  Arm64Mac: "arm64_mac",
} as const;
export type ArchitectureType = (typeof ArchitectureType)[keyof typeof ArchitectureType] | (string & {});

export const architectureTypeSchema: EnumSchema<ArchitectureType> =
  s.enumOf<ArchitectureType>(ArchitectureType);
