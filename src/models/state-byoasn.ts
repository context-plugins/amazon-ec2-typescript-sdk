import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The provisioning state of the BYOASN. */
export const StateByoasn = {
  Deprovisioned: "deprovisioned",
  FailedDeprovision: "failed-deprovision",
  FailedProvision: "failed-provision",
  PendingDeprovision: "pending-deprovision",
  PendingProvision: "pending-provision",
  Provisioned: "provisioned",
} as const;
export type StateByoasn = (typeof StateByoasn)[keyof typeof StateByoasn] | (string & {});

export const stateByoasnSchema: EnumSchema<StateByoasn> = s.enumOf<StateByoasn>(StateByoasn);
