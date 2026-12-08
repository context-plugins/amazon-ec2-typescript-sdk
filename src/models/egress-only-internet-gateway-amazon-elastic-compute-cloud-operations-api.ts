import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The exclusion configuration for egress-only internet gateway resource. */
export const EgressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApi = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type EgressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApi =
  | (typeof EgressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApi)[keyof typeof EgressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const egressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<EgressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<EgressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApi>(
    EgressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApi,
  );
