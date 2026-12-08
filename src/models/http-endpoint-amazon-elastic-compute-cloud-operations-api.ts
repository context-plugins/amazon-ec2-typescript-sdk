import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the IMDS endpoint for an instance is enabled or disabled. When disabled, the
 * instance metadata can't be accessed.
 */
export const HttpEndpointAmazonElasticComputeCloudOperationsApi = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpointAmazonElasticComputeCloudOperationsApi =
  | (typeof HttpEndpointAmazonElasticComputeCloudOperationsApi)[keyof typeof HttpEndpointAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const httpEndpointAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<HttpEndpointAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<HttpEndpointAmazonElasticComputeCloudOperationsApi>(
    HttpEndpointAmazonElasticComputeCloudOperationsApi,
  );
