import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled. If the
 * value is disabled, you cannot access your instance metadata.
 */
export const HttpEndpointAmazonElasticComputeCloudInstancesApi = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpointAmazonElasticComputeCloudInstancesApi =
  | (typeof HttpEndpointAmazonElasticComputeCloudInstancesApi)[keyof typeof HttpEndpointAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const httpEndpointAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<HttpEndpointAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<HttpEndpointAmazonElasticComputeCloudInstancesApi>(
    HttpEndpointAmazonElasticComputeCloudInstancesApi,
  );
