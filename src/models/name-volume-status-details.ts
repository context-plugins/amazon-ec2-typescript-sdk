import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the volume status. io-enabled - Indicates the volume I/O status. For more
 * information, see Amazon EBS volume status checks. io-performance - Indicates the volume
 * performance status. For more information, see Amazon EBS volume status checks.
 * initialization-state - Indicates the status of the volume initialization process. For more
 * information, see Initialize Amazon EBS volumes.
 */
export const NameVolumeStatusDetails = {
  IoEnabled: "io-enabled",
  IoPerformance: "io-performance",
  InitializationState: "initialization-state",
} as const;
export type NameVolumeStatusDetails =
  | (typeof NameVolumeStatusDetails)[keyof typeof NameVolumeStatusDetails]
  | (string & {});

export const nameVolumeStatusDetailsSchema: EnumSchema<NameVolumeStatusDetails> =
  s.enumOf<NameVolumeStatusDetails>(NameVolumeStatusDetails);
