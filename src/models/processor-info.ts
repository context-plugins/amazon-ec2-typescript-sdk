import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { supportedArchitectureSchema, type SupportedArchitecture } from "./supported-architecture.js";
import { supportedFeatureSchema, type SupportedFeature } from "./supported-feature.js";

export type ProcessorInfo = {
  /** The architectures supported by the instance type. */
  supportedArchitectures?: SupportedArchitecture[];
  /** The speed of the processor, in GHz. */
  sustainedClockSpeedInGhz?: number;
  /**
   * Indicates whether the instance type supports AMD SEV-SNP. If the request returns amd-sev-snp,
   * AMD SEV-SNP is supported. Otherwise, it is not supported. For more information, see AMD
   * SEV-SNP.
   */
  supportedFeatures?: SupportedFeature[];
  /** The manufacturer of the processor. */
  manufacturer?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processorInfoSchema: Schema<ProcessorInfo> = s.object<ProcessorInfo>(
  {
    supportedArchitectures: s.optional(s.array(s.lazy(() => supportedArchitectureSchema))),
    sustainedClockSpeedInGhz: s.optional(s.float64()),
    supportedFeatures: s.optional(s.array(s.lazy(() => supportedFeatureSchema))),
    manufacturer: s.optional(s.string()),
    _keysMap: {
      supportedArchitectures: "SupportedArchitectures",
      sustainedClockSpeedInGhz: "SustainedClockSpeedInGhz",
      supportedFeatures: "SupportedFeatures",
      manufacturer: "Manufacturer",
    },
  },
  { additionalProperties: s.json() },
);
