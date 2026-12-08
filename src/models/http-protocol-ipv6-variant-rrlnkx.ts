import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables the IPv6 endpoint for the instance metadata service. Applies only if you
 * enabled the HTTP metadata endpoint.
 */
export const HttpProtocolIpv6VariantRrlnkx = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpProtocolIpv6VariantRrlnkx =
  | (typeof HttpProtocolIpv6VariantRrlnkx)[keyof typeof HttpProtocolIpv6VariantRrlnkx]
  | (string & {});

export const httpProtocolIpv6VariantRrlnkxSchema: EnumSchema<HttpProtocolIpv6VariantRrlnkx> =
  s.enumOf<HttpProtocolIpv6VariantRrlnkx>(HttpProtocolIpv6VariantRrlnkx);
