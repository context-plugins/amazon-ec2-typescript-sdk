import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables the HTTP metadata endpoint on your instances. If the parameter is not
 * specified, the default state is enabled. If you specify a value of disabled, you will not be able
 * to access your instance metadata.
 */
export const HttpEndpointLaunchTemplateInstanceMetadataOptions = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpointLaunchTemplateInstanceMetadataOptions =
  | (typeof HttpEndpointLaunchTemplateInstanceMetadataOptions)[keyof typeof HttpEndpointLaunchTemplateInstanceMetadataOptions]
  | (string & {});

export const httpEndpointLaunchTemplateInstanceMetadataOptionsSchema: EnumSchema<HttpEndpointLaunchTemplateInstanceMetadataOptions> =
  s.enumOf<HttpEndpointLaunchTemplateInstanceMetadataOptions>(
    HttpEndpointLaunchTemplateInstanceMetadataOptions,
  );
