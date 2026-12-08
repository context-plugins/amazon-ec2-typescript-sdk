import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceNetworkInterfaceAssociationSchema,
  type InstanceNetworkInterfaceAssociation,
} from "./instance-network-interface-association.js";

export type InstancePrivateIpAddress = {
  association?: InstanceNetworkInterfaceAssociation;
  /**
   * Indicates whether this IPv4 address is the primary private IP address of the network interface.
   */
  primary?: boolean;
  /** The private IPv4 DNS name. */
  privateDnsName?: string;
  /** The private IPv4 address of the network interface. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instancePrivateIpAddressSchema: Schema<InstancePrivateIpAddress> =
  s.object<InstancePrivateIpAddress>(
    {
      association: s.optional(s.lazy(() => instanceNetworkInterfaceAssociationSchema)),
      primary: s.optional(s.boolean()),
      privateDnsName: s.optional(s.string()),
      privateIpAddress: s.optional(s.string()),
      _keysMap: {
        association: "Association",
        primary: "Primary",
        privateDnsName: "PrivateDnsName",
        privateIpAddress: "PrivateIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
