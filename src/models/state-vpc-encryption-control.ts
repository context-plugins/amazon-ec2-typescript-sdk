import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the VPC Encryption Control configuration. */
export const StateVpcEncryptionControl = {
  EnforceInProgress: "enforce-in-progress",
  MonitorInProgress: "monitor-in-progress",
  EnforceFailed: "enforce-failed",
  MonitorFailed: "monitor-failed",
  Deleting: "deleting",
  Deleted: "deleted",
  Available: "available",
  Creating: "creating",
  DeleteFailed: "delete-failed",
} as const;
export type StateVpcEncryptionControl =
  | (typeof StateVpcEncryptionControl)[keyof typeof StateVpcEncryptionControl]
  | (string & {});

export const stateVpcEncryptionControlSchema: EnumSchema<StateVpcEncryptionControl> =
  s.enumOf<StateVpcEncryptionControl>(StateVpcEncryptionControl);
