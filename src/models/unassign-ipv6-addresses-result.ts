import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnassignIpv6AddressesResult = {
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The IPv6 addresses that have been unassigned from the network interface. */
  unassignedIpv6Addresses?: string[];
  /** The IPv6 prefixes that have been unassigned from the network interface. */
  unassignedIpv6Prefixes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unassignIpv6AddressesResultSchema: Schema<UnassignIpv6AddressesResult> =
  s.object<UnassignIpv6AddressesResult>(
    {
      networkInterfaceId: s.optional(s.string()),
      unassignedIpv6Addresses: s.optional(s.array(s.string())),
      unassignedIpv6Prefixes: s.optional(s.array(s.string())),
      _keysMap: {
        networkInterfaceId: "NetworkInterfaceId",
        unassignedIpv6Addresses: "UnassignedIpv6Addresses",
        unassignedIpv6Prefixes: "UnassignedIpv6Prefixes",
      },
    },
    { additionalProperties: s.json() },
  );
