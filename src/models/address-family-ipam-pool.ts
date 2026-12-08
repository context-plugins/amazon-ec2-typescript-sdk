import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The address family of the pool. */
export const AddressFamilyIpamPool = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type AddressFamilyIpamPool =
  | (typeof AddressFamilyIpamPool)[keyof typeof AddressFamilyIpamPool]
  | (string & {});

export const addressFamilyIpamPoolSchema: EnumSchema<AddressFamilyIpamPool> =
  s.enumOf<AddressFamilyIpamPool>(AddressFamilyIpamPool);
