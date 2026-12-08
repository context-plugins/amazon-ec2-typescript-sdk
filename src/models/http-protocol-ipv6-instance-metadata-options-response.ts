import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.
 * Default: disabled
 */
export const HttpProtocolIpv6InstanceMetadataOptionsResponse = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpProtocolIpv6InstanceMetadataOptionsResponse =
  | (typeof HttpProtocolIpv6InstanceMetadataOptionsResponse)[keyof typeof HttpProtocolIpv6InstanceMetadataOptionsResponse]
  | (string & {});

export const httpProtocolIpv6InstanceMetadataOptionsResponseSchema: EnumSchema<HttpProtocolIpv6InstanceMetadataOptionsResponse> =
  s.enumOf<HttpProtocolIpv6InstanceMetadataOptionsResponse>(HttpProtocolIpv6InstanceMetadataOptionsResponse);
