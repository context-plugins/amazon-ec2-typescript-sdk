import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the prefix list. */
export const StateManagedPrefixList = {
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  CreateFailed: "create-failed",
  ModifyInProgress: "modify-in-progress",
  ModifyComplete: "modify-complete",
  ModifyFailed: "modify-failed",
  RestoreInProgress: "restore-in-progress",
  RestoreComplete: "restore-complete",
  RestoreFailed: "restore-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DeleteFailed: "delete-failed",
} as const;
export type StateManagedPrefixList =
  | (typeof StateManagedPrefixList)[keyof typeof StateManagedPrefixList]
  | (string & {});

export const stateManagedPrefixListSchema: EnumSchema<StateManagedPrefixList> =
  s.enumOf<StateManagedPrefixList>(StateManagedPrefixList);
