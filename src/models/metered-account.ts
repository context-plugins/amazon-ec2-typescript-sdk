import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A metered account is an Amazon Web Services account that is charged for active IP addresses
 * managed in IPAM. For more information, see Enable cost distribution in the Amazon VPC IPAM User
 * Guide. Possible values: ipam-owner (default): The Amazon Web Services account which owns the IPAM
 * is charged for all active IP addresses managed in IPAM. resource-owner: The Amazon Web Services
 * account that owns the IP address is charged for the active IP address.
 */
export const MeteredAccount = {
  IpamOwner: "ipam-owner",
  ResourceOwner: "resource-owner",
} as const;
export type MeteredAccount = (typeof MeteredAccount)[keyof typeof MeteredAccount] | (string & {});

export const meteredAccountSchema: EnumSchema<MeteredAccount> = s.enumOf<MeteredAccount>(MeteredAccount);
