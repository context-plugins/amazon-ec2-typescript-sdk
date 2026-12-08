import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the VPC endpoint. */
export const VpcEndpointState = {
  PendingAcceptance: "PendingAcceptance",
  Pending: "Pending",
  Available: "Available",
  Deleting: "Deleting",
  Deleted: "Deleted",
  Rejected: "Rejected",
  Failed: "Failed",
  Expired: "Expired",
  Partial: "Partial",
} as const;
export type VpcEndpointState = (typeof VpcEndpointState)[keyof typeof VpcEndpointState] | (string & {});

export const vpcEndpointStateSchema: EnumSchema<VpcEndpointState> =
  s.enumOf<VpcEndpointState>(VpcEndpointState);
