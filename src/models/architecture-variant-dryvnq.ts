import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The architecture of the AMI. Default: For Amazon EBS-backed AMIs, i386. For instance store-backed
 * AMIs, the architecture specified in the manifest file.
 */
export const ArchitectureVariantDryvnq = {
  I386: "i386",
  X8664: "x86_64",
  Arm64: "arm64",
  X8664Mac: "x86_64_mac",
  Arm64Mac: "arm64_mac",
} as const;
export type ArchitectureVariantDryvnq =
  | (typeof ArchitectureVariantDryvnq)[keyof typeof ArchitectureVariantDryvnq]
  | (string & {});

export const architectureVariantDryvnqSchema: EnumSchema<ArchitectureVariantDryvnq> =
  s.enumOf<ArchitectureVariantDryvnq>(ArchitectureVariantDryvnq);
