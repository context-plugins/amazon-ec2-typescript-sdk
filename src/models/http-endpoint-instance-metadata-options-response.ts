import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled. If the
 * value is disabled, you cannot access your instance metadata.
 */
export const HttpEndpointInstanceMetadataOptionsResponse = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpointInstanceMetadataOptionsResponse =
  | (typeof HttpEndpointInstanceMetadataOptionsResponse)[keyof typeof HttpEndpointInstanceMetadataOptionsResponse]
  | (string & {});

export const httpEndpointInstanceMetadataOptionsResponseSchema: EnumSchema<HttpEndpointInstanceMetadataOptionsResponse> =
  s.enumOf<HttpEndpointInstanceMetadataOptionsResponse>(HttpEndpointInstanceMetadataOptionsResponse);
