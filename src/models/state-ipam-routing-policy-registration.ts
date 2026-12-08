import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the routing policy registration. Valid values: pending-activate | activate-failed |
 * create-in-progress | create-complete | update-in-progress | update-complete | delete-in-progress
 * | delete-complete.
 */
export const StateIpamRoutingPolicyRegistration = {
  PendingActivate: "pending-activate",
  ActivateFailed: "activate-failed",
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  UpdateInProgress: "update-in-progress",
  UpdateComplete: "update-complete",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
} as const;
export type StateIpamRoutingPolicyRegistration =
  | (typeof StateIpamRoutingPolicyRegistration)[keyof typeof StateIpamRoutingPolicyRegistration]
  | (string & {});

export const stateIpamRoutingPolicyRegistrationSchema: EnumSchema<StateIpamRoutingPolicyRegistration> =
  s.enumOf<StateIpamRoutingPolicyRegistration>(StateIpamRoutingPolicyRegistration);
