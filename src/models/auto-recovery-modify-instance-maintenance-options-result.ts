import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provides information on the current automatic recovery behavior of your instance. */
export const AutoRecoveryModifyInstanceMaintenanceOptionsResult = {
  Disabled: "disabled",
  Default: "default",
} as const;
export type AutoRecoveryModifyInstanceMaintenanceOptionsResult =
  | (typeof AutoRecoveryModifyInstanceMaintenanceOptionsResult)[keyof typeof AutoRecoveryModifyInstanceMaintenanceOptionsResult]
  | (string & {});

export const autoRecoveryModifyInstanceMaintenanceOptionsResultSchema: EnumSchema<AutoRecoveryModifyInstanceMaintenanceOptionsResult> =
  s.enumOf<AutoRecoveryModifyInstanceMaintenanceOptionsResult>(
    AutoRecoveryModifyInstanceMaintenanceOptionsResult,
  );
