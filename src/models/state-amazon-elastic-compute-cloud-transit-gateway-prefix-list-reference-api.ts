import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the prefix list reference. */
export const StateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApi = {
  Pending: "pending",
  Available: "available",
  Modifying: "modifying",
  Deleting: "deleting",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApi>(
    StateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApi,
  );
