import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables or disables the IPv6 endpoint for the instance metadata service. Default: disabled */
export const HttpProtocolIpv6InstanceMetadataOptionsRequest = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpProtocolIpv6InstanceMetadataOptionsRequest =
  | (typeof HttpProtocolIpv6InstanceMetadataOptionsRequest)[keyof typeof HttpProtocolIpv6InstanceMetadataOptionsRequest]
  | (string & {});

export const httpProtocolIpv6InstanceMetadataOptionsRequestSchema: EnumSchema<HttpProtocolIpv6InstanceMetadataOptionsRequest> =
  s.enumOf<HttpProtocolIpv6InstanceMetadataOptionsRequest>(HttpProtocolIpv6InstanceMetadataOptionsRequest);
