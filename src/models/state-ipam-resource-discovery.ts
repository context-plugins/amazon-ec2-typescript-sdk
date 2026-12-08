import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The lifecycle state of the resource discovery. create-in-progress - Resource discovery is being
 * created. create-complete - Resource discovery creation is complete. create-failed - Resource
 * discovery creation has failed. modify-in-progress - Resource discovery is being modified.
 * modify-complete - Resource discovery modification is complete. modify-failed - Resource discovery
 * modification has failed. delete-in-progress - Resource discovery is being deleted.
 * delete-complete - Resource discovery deletion is complete. delete-failed - Resource discovery
 * deletion has failed. isolate-in-progress - Ama
 */
export const StateIpamResourceDiscovery = {
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  CreateFailed: "create-failed",
  ModifyInProgress: "modify-in-progress",
  ModifyComplete: "modify-complete",
  ModifyFailed: "modify-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DeleteFailed: "delete-failed",
  IsolateInProgress: "isolate-in-progress",
  IsolateComplete: "isolate-complete",
  RestoreInProgress: "restore-in-progress",
} as const;
export type StateIpamResourceDiscovery =
  | (typeof StateIpamResourceDiscovery)[keyof typeof StateIpamResourceDiscovery]
  | (string & {});

export const stateIpamResourceDiscoverySchema: EnumSchema<StateIpamResourceDiscovery> =
  s.enumOf<StateIpamResourceDiscovery>(StateIpamResourceDiscovery);
