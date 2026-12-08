import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of VPN connection the virtual private gateway supports. */
export const TypeAmazonElasticComputeCloudVpnGatewayApi = {
  Ipsec1: "ipsec.1",
} as const;
export type TypeAmazonElasticComputeCloudVpnGatewayApi =
  | (typeof TypeAmazonElasticComputeCloudVpnGatewayApi)[keyof typeof TypeAmazonElasticComputeCloudVpnGatewayApi]
  | (string & {});

export const typeAmazonElasticComputeCloudVpnGatewayApiSchema: EnumSchema<TypeAmazonElasticComputeCloudVpnGatewayApi> =
  s.enumOf<TypeAmazonElasticComputeCloudVpnGatewayApi>(TypeAmazonElasticComputeCloudVpnGatewayApi);
