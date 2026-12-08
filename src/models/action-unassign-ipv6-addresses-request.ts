import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUnassignIpv6AddressesRequest = {
  /** @default "UnassignIpv6Addresses" */
  action?: "UnassignIpv6Addresses";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IPv6 prefixes to unassign from the network interface. */
  ipv6Prefixes?: string[];
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /** The IPv6 addresses to unassign from the network interface. */
  ipv6Addresses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUnassignIpv6AddressesRequestSchema: Schema<ActionUnassignIpv6AddressesRequest> =
  s.object<ActionUnassignIpv6AddressesRequest>(
    {
      action: s.defaulted(s.literal("UnassignIpv6Addresses"), "UnassignIpv6Addresses"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      ipv6Prefixes: s.optional(s.array(s.string())),
      networkInterfaceId: s.string(),
      ipv6Addresses: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        ipv6Prefixes: "Ipv6Prefixes",
        networkInterfaceId: "NetworkInterfaceId",
        ipv6Addresses: "Ipv6Addresses",
      },
    },
    { additionalProperties: s.json() },
  );
