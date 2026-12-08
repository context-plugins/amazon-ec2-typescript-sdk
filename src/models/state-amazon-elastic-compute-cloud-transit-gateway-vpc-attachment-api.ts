import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the VPC attachment. Note that the initiating state has been deprecated. */
export const StateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi = {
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
export type StateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi>(
    StateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi,
  );
