import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Public IPv6 addresses are those advertised on the internet from Amazon Web Services. Private IP
 * addresses are not and cannot be advertised on the internet from Amazon Web Services.
 */
export const Ipv6AddressAttribute = {
  Public: "public",
  Private: "private",
} as const;
export type Ipv6AddressAttribute =
  | (typeof Ipv6AddressAttribute)[keyof typeof Ipv6AddressAttribute]
  | (string & {});

export const ipv6AddressAttributeSchema: EnumSchema<Ipv6AddressAttribute> =
  s.enumOf<Ipv6AddressAttribute>(Ipv6AddressAttribute);
