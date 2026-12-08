import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the metering policy entry. */
export const StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi = {
  Available: "available",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi>(
    StateAmazonElasticComputeCloudTransitGatewayMeteringPolicyEntryApi,
  );
