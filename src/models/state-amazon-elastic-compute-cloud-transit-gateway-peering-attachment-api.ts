import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the transit gateway peering attachment. Note that the initiating state has been
 * deprecated.
 */
export const StateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApi = {
  Initiating: "initiating",
  InitiatingRequest: "initiatingRequest",
  PendingAcceptance: "pendingAcceptance",
  RollingBack: "rollingBack",
  Pending: "pending",
  Available: "available",
  Modifying: "modifying",
  Deleting: "deleting",
  Deleted: "deleted",
  Failed: "failed",
  Rejected: "rejected",
  Rejecting: "rejecting",
  Failing: "failing",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApi>(
    StateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApi,
  );
