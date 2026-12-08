import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.
 * Default: disabled
 */
export const HttpProtocolIpv6 = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpProtocolIpv6 = (typeof HttpProtocolIpv6)[keyof typeof HttpProtocolIpv6] | (string & {});

export const httpProtocolIpv6Schema: EnumSchema<HttpProtocolIpv6> =
  s.enumOf<HttpProtocolIpv6>(HttpProtocolIpv6);
