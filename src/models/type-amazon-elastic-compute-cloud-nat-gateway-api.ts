import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of appliance attached to the NAT Gateway. For network firewall proxy functionality, this
 * will be "network-firewall-proxy".
 */
export const TypeAmazonElasticComputeCloudNatGatewayApi = {
  NetworkFirewallProxy: "network-firewall-proxy",
} as const;
export type TypeAmazonElasticComputeCloudNatGatewayApi =
  | (typeof TypeAmazonElasticComputeCloudNatGatewayApi)[keyof typeof TypeAmazonElasticComputeCloudNatGatewayApi]
  | (string & {});

export const typeAmazonElasticComputeCloudNatGatewayApiSchema: EnumSchema<TypeAmazonElasticComputeCloudNatGatewayApi> =
  s.enumOf<TypeAmazonElasticComputeCloudNatGatewayApi>(TypeAmazonElasticComputeCloudNatGatewayApi);
