import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The move status for the IP address. */
export const StatusRestoreAddressToClassicResult = {
  MoveInProgress: "MoveInProgress",
  InVpc: "InVpc",
  InClassic: "InClassic",
} as const;
export type StatusRestoreAddressToClassicResult =
  | (typeof StatusRestoreAddressToClassicResult)[keyof typeof StatusRestoreAddressToClassicResult]
  | (string & {});

export const statusRestoreAddressToClassicResultSchema: EnumSchema<StatusRestoreAddressToClassicResult> =
  s.enumOf<StatusRestoreAddressToClassicResult>(StatusRestoreAddressToClassicResult);
