import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnassignIpv6AddressesRequest = {
  /** The IPv6 prefixes to unassign from the network interface. */
  ipv6Prefixes?: string[];
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /** The IPv6 addresses to unassign from the network interface. */
  ipv6Addresses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unassignIpv6AddressesRequestSchema: Schema<UnassignIpv6AddressesRequest> =
  s.object<UnassignIpv6AddressesRequest>(
    {
      ipv6Prefixes: s.optional(s.array(s.string())),
      networkInterfaceId: s.string(),
      ipv6Addresses: s.optional(s.array(s.string())),
      _keysMap: {
        ipv6Prefixes: "Ipv6Prefixes",
        networkInterfaceId: "NetworkInterfaceId",
        ipv6Addresses: "Ipv6Addresses",
      },
    },
    { additionalProperties: s.json() },
  );
