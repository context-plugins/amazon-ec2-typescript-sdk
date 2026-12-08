import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The exclusion configuration for NAT gateway resource. */
export const NatGatewayAmazonElasticComputeCloudOperationsApi = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type NatGatewayAmazonElasticComputeCloudOperationsApi =
  | (typeof NatGatewayAmazonElasticComputeCloudOperationsApi)[keyof typeof NatGatewayAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const natGatewayAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<NatGatewayAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<NatGatewayAmazonElasticComputeCloudOperationsApi>(
    NatGatewayAmazonElasticComputeCloudOperationsApi,
  );
