import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether running instances should be terminated if the target capacity of the Spot Fleet
 * request is decreased below the current size of the Spot Fleet. Supported only for fleets of type
 * maintain.
 */
export const ExcessCapacityTerminationPolicyVariantDnxhev = {
  NoTermination: "noTermination",
  Default: "default",
} as const;
export type ExcessCapacityTerminationPolicyVariantDnxhev =
  | (typeof ExcessCapacityTerminationPolicyVariantDnxhev)[keyof typeof ExcessCapacityTerminationPolicyVariantDnxhev]
  | (string & {});

export const excessCapacityTerminationPolicyVariantDnxhevSchema: EnumSchema<ExcessCapacityTerminationPolicyVariantDnxhev> =
  s.enumOf<ExcessCapacityTerminationPolicyVariantDnxhev>(ExcessCapacityTerminationPolicyVariantDnxhev);
