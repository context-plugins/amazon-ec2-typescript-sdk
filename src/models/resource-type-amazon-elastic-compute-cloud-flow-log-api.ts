import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource to monitor. */
export const ResourceTypeAmazonElasticComputeCloudFlowLogApi = {
  Vpc: "VPC",
  Subnet: "Subnet",
  NetworkInterface: "NetworkInterface",
  TransitGateway: "TransitGateway",
  TransitGatewayAttachment: "TransitGatewayAttachment",
  RegionalNatGateway: "RegionalNatGateway",
  CoreNetwork: "CoreNetwork",
  CoreNetworkEdge: "CoreNetworkEdge",
  CoreNetworkAttachment: "CoreNetworkAttachment",
} as const;
export type ResourceTypeAmazonElasticComputeCloudFlowLogApi =
  | (typeof ResourceTypeAmazonElasticComputeCloudFlowLogApi)[keyof typeof ResourceTypeAmazonElasticComputeCloudFlowLogApi]
  | (string & {});

export const resourceTypeAmazonElasticComputeCloudFlowLogApiSchema: EnumSchema<ResourceTypeAmazonElasticComputeCloudFlowLogApi> =
  s.enumOf<ResourceTypeAmazonElasticComputeCloudFlowLogApi>(ResourceTypeAmazonElasticComputeCloudFlowLogApi);
