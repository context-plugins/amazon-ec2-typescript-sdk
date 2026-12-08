import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP protocol assigned to this IPAM pool. You must choose either IPv4 or IPv6 protocol for a
 * pool.
 */
export const AddressFamily = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type AddressFamily = (typeof AddressFamily)[keyof typeof AddressFamily] | (string & {});

export const addressFamilySchema: EnumSchema<AddressFamily> = s.enumOf<AddressFamily>(AddressFamily);
