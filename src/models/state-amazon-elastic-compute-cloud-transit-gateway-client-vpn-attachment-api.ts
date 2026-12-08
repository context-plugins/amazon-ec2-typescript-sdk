import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Transit Gateway attachment. */
export const StateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApi = {
  PendingAcceptance: "pending-acceptance",
  Pending: "pending",
  Rejected: "rejected",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApi>(
    StateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApi,
  );
