import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceNetworkInterfaceAssociation = {
  /** The carrier IP address associated with the network interface. */
  carrierIp?: string;
  /** The customer-owned IP address associated with the network interface. */
  customerOwnedIp?: string;
  /** The ID of the owner of the Elastic IP address. */
  ipOwnerId?: string;
  /** The public DNS name. */
  publicDnsName?: string;
  /** The public IP address or Elastic IP address bound to the network interface. */
  publicIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceNetworkInterfaceAssociationSchema: Schema<InstanceNetworkInterfaceAssociation> =
  s.object<InstanceNetworkInterfaceAssociation>(
    {
      carrierIp: s.optional(s.string()),
      customerOwnedIp: s.optional(s.string()),
      ipOwnerId: s.optional(s.string()),
      publicDnsName: s.optional(s.string()),
      publicIp: s.optional(s.string()),
      _keysMap: {
        carrierIp: "CarrierIp",
        customerOwnedIp: "CustomerOwnedIp",
        ipOwnerId: "IpOwnerId",
        publicDnsName: "PublicDnsName",
        publicIp: "PublicIp",
      },
    },
    { additionalProperties: s.json() },
  );
