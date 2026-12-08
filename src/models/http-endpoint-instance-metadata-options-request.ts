import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables the HTTP metadata endpoint on your instances. If you specify a value of
 * disabled, you cannot access your instance metadata. Default: enabled
 */
export const HttpEndpointInstanceMetadataOptionsRequest = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpointInstanceMetadataOptionsRequest =
  | (typeof HttpEndpointInstanceMetadataOptionsRequest)[keyof typeof HttpEndpointInstanceMetadataOptionsRequest]
  | (string & {});

export const httpEndpointInstanceMetadataOptionsRequestSchema: EnumSchema<HttpEndpointInstanceMetadataOptionsRequest> =
  s.enumOf<HttpEndpointInstanceMetadataOptionsRequest>(HttpEndpointInstanceMetadataOptionsRequest);
