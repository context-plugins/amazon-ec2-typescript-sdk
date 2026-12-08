import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssignIpv6AddressesRequest = {
  /** @default "AssignIpv6Addresses" */
  action?: "AssignIpv6Addresses";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The number of IPv6 prefixes that Amazon Web Services automatically assigns to the network
   * interface. You cannot use this option if you use the Ipv6Prefixes option.
   */
  ipv6PrefixCount?: number;
  /**
   * One or more IPv6 prefixes assigned to the network interface. You can't use this option if you
   * use the Ipv6PrefixCount option.
   */
  ipv6Prefixes?: string[];
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /**
   * The IPv6 addresses to be assigned to the network interface. You can't use this option if you're
   * specifying a number of IPv6 addresses.
   */
  ipv6Addresses?: string[];
  /**
   * The number of additional IPv6 addresses to assign to the network interface. The specified
   * number of IPv6 addresses are assigned in addition to the existing IPv6 addresses that are
   * already assigned to the network interface. Amazon EC2 automatically selects the IPv6 addresses
   * from the subnet range. You can't use this option if specifying specific IPv6 addresses.
   */
  ipv6AddressCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssignIpv6AddressesRequestSchema: Schema<ActionAssignIpv6AddressesRequest> =
  s.object<ActionAssignIpv6AddressesRequest>(
    {
      action: s.defaulted(s.literal("AssignIpv6Addresses"), "AssignIpv6Addresses"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      ipv6PrefixCount: s.optional(s.int()),
      ipv6Prefixes: s.optional(s.array(s.string())),
      networkInterfaceId: s.string(),
      ipv6Addresses: s.optional(s.array(s.string())),
      ipv6AddressCount: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        ipv6PrefixCount: "Ipv6PrefixCount",
        ipv6Prefixes: "Ipv6Prefixes",
        networkInterfaceId: "NetworkInterfaceId",
        ipv6Addresses: "Ipv6Addresses",
        ipv6AddressCount: "Ipv6AddressCount",
      },
    },
    { additionalProperties: s.json() },
  );
