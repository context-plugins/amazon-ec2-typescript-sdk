import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The architecture of the instance. */
export const ArchitectureImportInstanceLaunchSpecification = {
  I386: "i386",
  X8664: "x86_64",
  Arm64: "arm64",
  X8664Mac: "x86_64_mac",
  Arm64Mac: "arm64_mac",
} as const;
export type ArchitectureImportInstanceLaunchSpecification =
  | (typeof ArchitectureImportInstanceLaunchSpecification)[keyof typeof ArchitectureImportInstanceLaunchSpecification]
  | (string & {});

export const architectureImportInstanceLaunchSpecificationSchema: EnumSchema<ArchitectureImportInstanceLaunchSpecification> =
  s.enumOf<ArchitectureImportInstanceLaunchSpecification>(ArchitectureImportInstanceLaunchSpecification);
