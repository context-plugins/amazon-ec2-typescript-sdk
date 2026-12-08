import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes.
 * Each scope represents the IP space for a single network. The private scope is intended for all
 * private IP address space. The public scope is intended for all public IP address space. Scopes
 * enable you to reuse IP addresses across multiple unconnected networks without causing IP address
 * overlap or conflict.
 */
export const IpamScopeType = {
  Public: "public",
  Private: "private",
} as const;
export type IpamScopeType = (typeof IpamScopeType)[keyof typeof IpamScopeType] | (string & {});

export const ipamScopeTypeSchema: EnumSchema<IpamScopeType> = s.enumOf<IpamScopeType>(IpamScopeType);
