import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The exclusion configuration for internet gateway resource. */
export const InternetGatewayAmazonElasticComputeCloudOperationsApi = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type InternetGatewayAmazonElasticComputeCloudOperationsApi =
  | (typeof InternetGatewayAmazonElasticComputeCloudOperationsApi)[keyof typeof InternetGatewayAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const internetGatewayAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<InternetGatewayAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<InternetGatewayAmazonElasticComputeCloudOperationsApi>(
    InternetGatewayAmazonElasticComputeCloudOperationsApi,
  );
