import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity that manages the IPAM policy. */
export const ManagedByGetEnabledIpamPolicyResult = {
  Account: "account",
  DelegatedAdministratorForIpam: "delegated-administrator-for-ipam",
} as const;
export type ManagedByGetEnabledIpamPolicyResult =
  | (typeof ManagedByGetEnabledIpamPolicyResult)[keyof typeof ManagedByGetEnabledIpamPolicyResult]
  | (string & {});

export const managedByGetEnabledIpamPolicyResultSchema: EnumSchema<ManagedByGetEnabledIpamPolicyResult> =
  s.enumOf<ManagedByGetEnabledIpamPolicyResult>(ManagedByGetEnabledIpamPolicyResult);
