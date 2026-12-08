import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The address family (IPv4 or IPv6) for the IPAM prefix list resolver. */
export const AddressFamilyIpamPrefixListResolver = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type AddressFamilyIpamPrefixListResolver =
  | (typeof AddressFamilyIpamPrefixListResolver)[keyof typeof AddressFamilyIpamPrefixListResolver]
  | (string & {});

export const addressFamilyIpamPrefixListResolverSchema: EnumSchema<AddressFamilyIpamPrefixListResolver> =
  s.enumOf<AddressFamilyIpamPrefixListResolver>(AddressFamilyIpamPrefixListResolver);
