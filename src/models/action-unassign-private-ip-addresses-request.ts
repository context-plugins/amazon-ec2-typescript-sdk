import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUnassignPrivateIpAddressesRequest = {
  /** @default "UnassignPrivateIpAddresses" */
  action?: "UnassignPrivateIpAddresses";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IPv4 prefixes to unassign from the network interface. */
  ipv4Prefixes?: string[];
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /**
   * The secondary private IP addresses to unassign from the network interface. You can specify this
   * option multiple times to unassign more than one IP address.
   */
  privateIpAddresses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUnassignPrivateIpAddressesRequestSchema: Schema<ActionUnassignPrivateIpAddressesRequest> =
  s.object<ActionUnassignPrivateIpAddressesRequest>(
    {
      action: s.defaulted(s.literal("UnassignPrivateIpAddresses"), "UnassignPrivateIpAddresses"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      ipv4Prefixes: s.optional(s.array(s.string())),
      networkInterfaceId: s.string(),
      privateIpAddresses: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        ipv4Prefixes: "Ipv4Prefixes",
        networkInterfaceId: "NetworkInterfaceId",
        privateIpAddresses: "PrivateIpAddresses",
      },
    },
    { additionalProperties: s.json() },
  );
