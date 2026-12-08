import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the transit gateway metering policy. */
export const StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApi = {
  Available: "available",
  Deleted: "deleted",
  Pending: "pending",
  Modifying: "modifying",
  Deleting: "deleting",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApi>(
    StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyApi,
  );
