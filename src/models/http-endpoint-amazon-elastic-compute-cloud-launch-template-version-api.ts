import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables the HTTP metadata endpoint on your instances. If the parameter is not
 * specified, the default state is enabled. If you specify a value of disabled, you will not be able
 * to access your instance metadata.
 */
export const HttpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApi = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApi =
  | (typeof HttpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApi)[keyof typeof HttpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApi]
  | (string & {});

export const httpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApiSchema: EnumSchema<HttpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApi> =
  s.enumOf<HttpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApi>(
    HttpEndpointAmazonElasticComputeCloudLaunchTemplateVersionApi,
  );
