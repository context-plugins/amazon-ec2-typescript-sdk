import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the CIDR. */
export const StateIpamPoolCidr = {
  PendingProvision: "pending-provision",
  Provisioned: "provisioned",
  FailedProvision: "failed-provision",
  PendingDeprovision: "pending-deprovision",
  Deprovisioned: "deprovisioned",
  FailedDeprovision: "failed-deprovision",
  PendingImport: "pending-import",
  FailedImport: "failed-import",
} as const;
export type StateIpamPoolCidr = (typeof StateIpamPoolCidr)[keyof typeof StateIpamPoolCidr] | (string & {});

export const stateIpamPoolCidrSchema: EnumSchema<StateIpamPoolCidr> =
  s.enumOf<StateIpamPoolCidr>(StateIpamPoolCidr);
