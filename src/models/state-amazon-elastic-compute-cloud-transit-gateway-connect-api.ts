import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the attachment. */
export const StateAmazonElasticComputeCloudTransitGatewayConnectApi = {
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
export type StateAmazonElasticComputeCloudTransitGatewayConnectApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayConnectApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayConnectApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayConnectApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayConnectApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayConnectApi>(
    StateAmazonElasticComputeCloudTransitGatewayConnectApi,
  );
