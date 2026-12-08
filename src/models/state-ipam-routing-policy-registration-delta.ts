import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the delta. Valid values: pending | published | failed. */
export const StateIpamRoutingPolicyRegistrationDelta = {
  Pending: "pending",
  Published: "published",
  Failed: "failed",
} as const;
export type StateIpamRoutingPolicyRegistrationDelta =
  | (typeof StateIpamRoutingPolicyRegistrationDelta)[keyof typeof StateIpamRoutingPolicyRegistrationDelta]
  | (string & {});

export const stateIpamRoutingPolicyRegistrationDeltaSchema: EnumSchema<StateIpamRoutingPolicyRegistrationDelta> =
  s.enumOf<StateIpamRoutingPolicyRegistrationDelta>(StateIpamRoutingPolicyRegistrationDelta);
