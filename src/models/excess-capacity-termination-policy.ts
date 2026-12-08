import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether running instances should be terminated if the total target capacity of the EC2
 * Fleet is decreased below the current size of the EC2 Fleet. Supported only for fleets of type
 * maintain.
 */
export const ExcessCapacityTerminationPolicy = {
  NoTermination: "no-termination",
  Termination: "termination",
} as const;
export type ExcessCapacityTerminationPolicy =
  | (typeof ExcessCapacityTerminationPolicy)[keyof typeof ExcessCapacityTerminationPolicy]
  | (string & {});

export const excessCapacityTerminationPolicySchema: EnumSchema<ExcessCapacityTerminationPolicy> =
  s.enumOf<ExcessCapacityTerminationPolicy>(ExcessCapacityTerminationPolicy);
