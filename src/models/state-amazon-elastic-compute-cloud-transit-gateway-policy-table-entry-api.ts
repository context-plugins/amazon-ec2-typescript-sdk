import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the transit gateway policy table entry. */
export const StateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApi = {
  Active: "active",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApi>(
    StateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApi,
  );
