import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInterfaceAssociationSchema,
  type NetworkInterfaceAssociation,
} from "./network-interface-association.js";

export type NetworkInterfacePrivateIpAddress = {
  association?: NetworkInterfaceAssociation;
  /**
   * Indicates whether this IPv4 address is the primary private IPv4 address of the network
   * interface.
   */
  primary?: boolean;
  /** The private DNS name. */
  privateDnsName?: string;
  /** The private IPv4 address. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfacePrivateIpAddressSchema: Schema<NetworkInterfacePrivateIpAddress> =
  s.object<NetworkInterfacePrivateIpAddress>(
    {
      association: s.optional(s.lazy(() => networkInterfaceAssociationSchema)),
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
