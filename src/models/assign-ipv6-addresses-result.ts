import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssignIpv6AddressesResult = {
  /**
   * The new IPv6 addresses assigned to the network interface. Existing IPv6 addresses that were
   * assigned to the network interface before the request are not included.
   */
  assignedIpv6Addresses?: string[];
  /** The IPv6 prefixes that are assigned to the network interface. */
  assignedIpv6Prefixes?: string[];
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignIpv6AddressesResultSchema: Schema<AssignIpv6AddressesResult> =
  s.object<AssignIpv6AddressesResult>(
    {
      assignedIpv6Addresses: s.optional(s.array(s.string())),
      assignedIpv6Prefixes: s.optional(s.array(s.string())),
      networkInterfaceId: s.optional(s.string()),
      _keysMap: {
        assignedIpv6Addresses: "AssignedIpv6Addresses",
        assignedIpv6Prefixes: "AssignedIpv6Prefixes",
        networkInterfaceId: "NetworkInterfaceId",
      },
    },
    { additionalProperties: s.json() },
  );
