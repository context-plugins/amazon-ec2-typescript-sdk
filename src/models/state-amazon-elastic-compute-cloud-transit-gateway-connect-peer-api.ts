import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Connect peer. */
export const StateAmazonElasticComputeCloudTransitGatewayConnectPeerApi = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayConnectPeerApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayConnectPeerApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayConnectPeerApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayConnectPeerApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayConnectPeerApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayConnectPeerApi>(
    StateAmazonElasticComputeCloudTransitGatewayConnectPeerApi,
  );
