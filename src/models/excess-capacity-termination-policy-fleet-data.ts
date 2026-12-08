import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether running instances should be terminated if the target capacity of the EC2 Fleet
 * is decreased below the current size of the EC2 Fleet. Supported only for fleets of type maintain.
 */
export const ExcessCapacityTerminationPolicyFleetData = {
  NoTermination: "no-termination",
  Termination: "termination",
} as const;
export type ExcessCapacityTerminationPolicyFleetData =
  | (typeof ExcessCapacityTerminationPolicyFleetData)[keyof typeof ExcessCapacityTerminationPolicyFleetData]
  | (string & {});

export const excessCapacityTerminationPolicyFleetDataSchema: EnumSchema<ExcessCapacityTerminationPolicyFleetData> =
  s.enumOf<ExcessCapacityTerminationPolicyFleetData>(ExcessCapacityTerminationPolicyFleetData);
