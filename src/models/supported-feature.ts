import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedFeature = {
  AmdSevSnp: "amd-sev-snp",
  NestedVirtualization: "nested-virtualization",
} as const;
export type SupportedFeature = (typeof SupportedFeature)[keyof typeof SupportedFeature] | (string & {});

export const supportedFeatureSchema: EnumSchema<SupportedFeature> =
  s.enumOf<SupportedFeature>(SupportedFeature);
