import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnassignPrivateIpAddressesRequest = {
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

export const unassignPrivateIpAddressesRequestSchema: Schema<UnassignPrivateIpAddressesRequest> =
  s.object<UnassignPrivateIpAddressesRequest>(
    {
      ipv4Prefixes: s.optional(s.array(s.string())),
      networkInterfaceId: s.string(),
      privateIpAddresses: s.optional(s.array(s.string())),
      _keysMap: {
        ipv4Prefixes: "Ipv4Prefixes",
        networkInterfaceId: "NetworkInterfaceId",
        privateIpAddresses: "PrivateIpAddresses",
      },
    },
    { additionalProperties: s.json() },
  );
