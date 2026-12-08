import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the address range. advertised: The address range is being advertised to the internet
 * by Amazon Web Services. deprovisioned: The address range is deprovisioned. failed-deprovision:
 * The request to deprovision the address range was unsuccessful. Ensure that all EIPs from the
 * range have been deallocated and try again. failed-provision: The request to provision the address
 * range was unsuccessful. pending-deprovision: You’ve submitted a request to deprovision an address
 * range and it's pending. pending-provision: You’ve submitted a request to provision an address
 * range and it's pending.
 */
export const StateByoipCidr = {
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
export type StateByoipCidr = (typeof StateByoipCidr)[keyof typeof StateByoipCidr] | (string & {});

export const stateByoipCidrSchema: EnumSchema<StateByoipCidr> = s.enumOf<StateByoipCidr>(StateByoipCidr);
