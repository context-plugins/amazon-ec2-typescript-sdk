import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the BYOIP CIDR. Possible values: advertised - The CIDR is being advertised.
 * deprovisioned - The CIDR has been deprovisioned. failed-deprovision - Deprovisioning failed.
 * failed-provision - Provisioning failed. pending-deprovision - Deprovisioning is in progress.
 * pending-provision - Provisioning is in progress. provisioned - The CIDR is provisioned.
 * provisioned-not-publicly-advertisable - The CIDR is provisioned but not publicly advertisable.
 */
export const StateAdvertised = {
  Advertised: "advertised",
  Deprovisioned: "deprovisioned",
  FailedDeprovision: "failed-deprovision",
  FailedProvision: "failed-provision",
  PendingAdvertising: "pending-advertising",
  PendingDeprovision: "pending-deprovision",
  PendingProvision: "pending-provision",
  PendingWithdrawal: "pending-withdrawal",
  Provisioned: "provisioned",
  ProvisionedNotPubliclyAdvertisable: "provisioned-not-publicly-advertisable",
} as const;
export type StateAdvertised = (typeof StateAdvertised)[keyof typeof StateAdvertised] | (string & {});

export const stateAdvertisedSchema: EnumSchema<StateAdvertised> = s.enumOf<StateAdvertised>(StateAdvertised);
