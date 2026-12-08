import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssignPrivateIpAddressesRequest = {
  /** @default "AssignPrivateIpAddresses" */
  action?: "AssignPrivateIpAddresses";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * One or more IPv4 prefixes assigned to the network interface. You can't use this option if you
   * use the Ipv4PrefixCount option.
   */
  ipv4Prefixes?: string[];
  /**
   * The number of IPv4 prefixes that Amazon Web Services automatically assigns to the network
   * interface. You can't use this option if you use the Ipv4 Prefixes option.
   */
  ipv4PrefixCount?: number;
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /**
   * The IP addresses to be assigned as a secondary private IP address to the network interface. You
   * can't specify this parameter when also specifying a number of secondary IP addresses. If you
   * don't specify an IP address, Amazon EC2 automatically selects an IP address within the subnet
   * range.
   */
  privateIpAddresses?: string[];
  /**
   * The number of secondary IP addresses to assign to the network interface. You can't specify this
   * parameter when also specifying private IP addresses.
   */
  secondaryPrivateIpAddressCount?: number;
  /**
   * Indicates whether to allow an IP address that is already assigned to another network interface
   * or instance to be reassigned to the specified network interface.
   */
  allowReassignment?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssignPrivateIpAddressesRequestSchema: Schema<ActionAssignPrivateIpAddressesRequest> =
  s.object<ActionAssignPrivateIpAddressesRequest>(
    {
      action: s.defaulted(s.literal("AssignPrivateIpAddresses"), "AssignPrivateIpAddresses"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      ipv4Prefixes: s.optional(s.array(s.string())),
      ipv4PrefixCount: s.optional(s.int()),
      networkInterfaceId: s.string(),
      privateIpAddresses: s.optional(s.array(s.string())),
      secondaryPrivateIpAddressCount: s.optional(s.int()),
      allowReassignment: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        ipv4Prefixes: "Ipv4Prefixes",
        ipv4PrefixCount: "Ipv4PrefixCount",
        networkInterfaceId: "NetworkInterfaceId",
        privateIpAddresses: "PrivateIpAddresses",
        secondaryPrivateIpAddressCount: "SecondaryPrivateIpAddressCount",
        allowReassignment: "AllowReassignment",
      },
    },
    { additionalProperties: s.json() },
  );
