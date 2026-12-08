import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the carrier gateway. */
export const StateAmazonElasticComputeCloudCarrierGatewayApi = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudCarrierGatewayApi =
  | (typeof StateAmazonElasticComputeCloudCarrierGatewayApi)[keyof typeof StateAmazonElasticComputeCloudCarrierGatewayApi]
  | (string & {});

export const stateAmazonElasticComputeCloudCarrierGatewayApiSchema: EnumSchema<StateAmazonElasticComputeCloudCarrierGatewayApi> =
  s.enumOf<StateAmazonElasticComputeCloudCarrierGatewayApi>(StateAmazonElasticComputeCloudCarrierGatewayApi);
