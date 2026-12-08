import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current provisioning status of the VPN tunnel. */
export const ProvisioningStatus = {
  Available: "available",
  Pending: "pending",
  Failed: "failed",
} as const;
export type ProvisioningStatus = (typeof ProvisioningStatus)[keyof typeof ProvisioningStatus] | (string & {});

export const provisioningStatusSchema: EnumSchema<ProvisioningStatus> =
  s.enumOf<ProvisioningStatus>(ProvisioningStatus);
