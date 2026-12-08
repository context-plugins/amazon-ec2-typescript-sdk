import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The address status. */
export const StatusAmazonElasticComputeCloudNatGatewayApi = {
  Assigning: "assigning",
  Unassigning: "unassigning",
  Associating: "associating",
  Disassociating: "disassociating",
  Succeeded: "succeeded",
  Failed: "failed",
} as const;
export type StatusAmazonElasticComputeCloudNatGatewayApi =
  | (typeof StatusAmazonElasticComputeCloudNatGatewayApi)[keyof typeof StatusAmazonElasticComputeCloudNatGatewayApi]
  | (string & {});

export const statusAmazonElasticComputeCloudNatGatewayApiSchema: EnumSchema<StatusAmazonElasticComputeCloudNatGatewayApi> =
  s.enumOf<StatusAmazonElasticComputeCloudNatGatewayApi>(StatusAmazonElasticComputeCloudNatGatewayApi);
