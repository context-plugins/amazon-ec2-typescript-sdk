import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkInterfaceAssociation = {
  /** The allocation ID. */
  allocationId?: string;
  /** The association ID. */
  associationId?: string;
  /** The ID of the Elastic IP address owner. */
  ipOwnerId?: string;
  /** The public DNS name. */
  publicDnsName?: string;
  /** The address of the Elastic IP address bound to the network interface. */
  publicIp?: string;
  /** The customer-owned IP address associated with the network interface. */
  customerOwnedIp?: string;
  /**
   * The carrier IP address associated with the network interface. This option is only available
   * when the network interface is in a subnet which is associated with a Wavelength Zone.
   */
  carrierIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceAssociationSchema: Schema<NetworkInterfaceAssociation> =
  s.object<NetworkInterfaceAssociation>(
    {
      allocationId: s.optional(s.string()),
      associationId: s.optional(s.string()),
      ipOwnerId: s.optional(s.string()),
      publicDnsName: s.optional(s.string()),
      publicIp: s.optional(s.string()),
      customerOwnedIp: s.optional(s.string()),
      carrierIp: s.optional(s.string()),
      _keysMap: {
        allocationId: "AllocationId",
        associationId: "AssociationId",
        ipOwnerId: "IpOwnerId",
        publicDnsName: "PublicDnsName",
        publicIp: "PublicIp",
        customerOwnedIp: "CustomerOwnedIp",
        carrierIp: "CarrierIp",
      },
    },
    { additionalProperties: s.json() },
  );
