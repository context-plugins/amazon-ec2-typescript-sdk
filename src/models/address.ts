import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainSchema, type Domain } from "./domain.js";
import { serviceManagedSchema, type ServiceManaged } from "./service-managed.js";
import { tagSchema, type Tag } from "./tag.js";

export type Address = {
  /** The ID representing the allocation of the address. */
  allocationId?: string;
  /** The ID representing the association of the address with an instance. */
  associationId?: string;
  /** The network (vpc). */
  domain?: Domain;
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The ID of the Amazon Web Services account that owns the network interface. */
  networkInterfaceOwnerId?: string;
  /** The private IP address associated with the Elastic IP address. */
  privateIpAddress?: string;
  /** Any tags assigned to the Elastic IP address. */
  tags?: Tag[];
  /** The ID of an address pool. */
  publicIpv4Pool?: string;
  /**
   * The name of the unique set of Availability Zones, Local Zones, or Wavelength Zones from which
   * Amazon Web Services advertises IP addresses.
   */
  networkBorderGroup?: string;
  /** The customer-owned IP address. */
  customerOwnedIp?: string;
  /** The ID of the customer-owned address pool. */
  customerOwnedIpv4Pool?: string;
  /**
   * The carrier IP address associated. This option is only available for network interfaces which
   * reside in a subnet in a Wavelength Zone (for example an EC2 instance).
   */
  carrierIp?: string;
  /** The ID of the subnet where the IP address is allocated. */
  subnetId?: string;
  /** The service that manages the elastic IP address. The only option supported today is alb. */
  serviceManaged?: ServiceManaged;
  /** The ID of the instance that the address is associated with (if any). */
  instanceId?: string;
  /** The Elastic IP address. */
  publicIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressSchema: Schema<Address> = s.object<Address>(
  {
    allocationId: s.optional(s.string()),
    associationId: s.optional(s.string()),
    domain: s.optional(s.lazy(() => domainSchema)),
    networkInterfaceId: s.optional(s.string()),
    networkInterfaceOwnerId: s.optional(s.string()),
    privateIpAddress: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    publicIpv4Pool: s.optional(s.string()),
    networkBorderGroup: s.optional(s.string()),
    customerOwnedIp: s.optional(s.string()),
    customerOwnedIpv4Pool: s.optional(s.string()),
    carrierIp: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    serviceManaged: s.optional(s.lazy(() => serviceManagedSchema)),
    instanceId: s.optional(s.string()),
    publicIp: s.optional(s.string()),
    _keysMap: {
      allocationId: "AllocationId",
      associationId: "AssociationId",
      domain: "Domain",
      networkInterfaceId: "NetworkInterfaceId",
      networkInterfaceOwnerId: "NetworkInterfaceOwnerId",
      privateIpAddress: "PrivateIpAddress",
      tags: "Tags",
      publicIpv4Pool: "PublicIpv4Pool",
      networkBorderGroup: "NetworkBorderGroup",
      customerOwnedIp: "CustomerOwnedIp",
      customerOwnedIpv4Pool: "CustomerOwnedIpv4Pool",
      carrierIp: "CarrierIp",
      subnetId: "SubnetId",
      serviceManaged: "ServiceManaged",
      instanceId: "InstanceId",
      publicIp: "PublicIp",
    },
  },
  { additionalProperties: s.json() },
);
