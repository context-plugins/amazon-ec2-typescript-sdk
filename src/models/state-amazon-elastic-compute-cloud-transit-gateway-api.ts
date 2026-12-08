import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the transit gateway. */
export const StateAmazonElasticComputeCloudTransitGatewayApi = {
  Pending: "pending",
  Available: "available",
  Modifying: "modifying",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayApi>(StateAmazonElasticComputeCloudTransitGatewayApi);
