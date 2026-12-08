import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionTrackingSpecificationSchema,
  type ConnectionTrackingSpecification,
} from "./connection-tracking-specification.js";
import { instanceIpv6AddressSchema, type InstanceIpv6Address } from "./instance-ipv6-address.js";
import {
  ipv4PrefixSpecificationResponseSchema,
  type Ipv4PrefixSpecificationResponse,
} from "./ipv4-prefix-specification-response.js";
import {
  ipv6PrefixSpecificationResponseSchema,
  type Ipv6PrefixSpecificationResponse,
} from "./ipv6-prefix-specification-response.js";
import {
  launchTemplateEnaSrdSpecificationSchema,
  type LaunchTemplateEnaSrdSpecification,
} from "./launch-template-ena-srd-specification.js";
import {
  privateIpAddressSpecificationSchema,
  type PrivateIpAddressSpecification,
} from "./private-ip-address-specification.js";

export type LaunchTemplateInstanceNetworkInterfaceSpecification = {
  /**
   * Indicates whether to associate a Carrier IP address with eth0 for a new network interface. Use
   * this option when you launch an instance in a Wavelength Zone and want to associate a Carrier IP
   * address with the network interface. For more information about Carrier IP addresses, see
   * Carrier IP address in the Wavelength Developer Guide.
   */
  associateCarrierIpAddress?: boolean;
  /**
   * Indicates whether to associate a public IPv4 address with eth0 for a new network interface.
   * Amazon Web Services charges for all public IPv4 addresses, including public IPv4 addresses
   * associated with running instances and Elastic IP addresses. For more information, see the
   * Public IPv4 Address tab on the Amazon VPC pricing page.
   */
  associatePublicIpAddress?: boolean;
  /** Indicates whether the network interface is deleted when the instance is terminated. */
  deleteOnTermination?: boolean;
  /** A description for the network interface. */
  description?: string;
  /** The device index for the network interface attachment. */
  deviceIndex?: number;
  /** The IDs of one or more security groups. */
  groups?: string[];
  /** The type of network interface. */
  interfaceType?: string;
  /** The number of IPv6 addresses for the network interface. */
  ipv6AddressCount?: number;
  /** The IPv6 addresses for the network interface. */
  ipv6Addresses?: InstanceIpv6Address[];
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The primary private IPv4 address of the network interface. */
  privateIpAddress?: string;
  /** One or more private IPv4 addresses. */
  privateIpAddresses?: PrivateIpAddressSpecification[];
  /** The number of secondary private IPv4 addresses for the network interface. */
  secondaryPrivateIpAddressCount?: number;
  /** The ID of the subnet for the network interface. */
  subnetId?: string;
  /** The index of the network card. */
  networkCardIndex?: number;
  /** One or more IPv4 prefixes assigned to the network interface. */
  ipv4Prefixes?: Ipv4PrefixSpecificationResponse[];
  /**
   * The number of IPv4 prefixes that Amazon Web Services automatically assigned to the network
   * interface.
   */
  ipv4PrefixCount?: number;
  /** One or more IPv6 prefixes assigned to the network interface. */
  ipv6Prefixes?: Ipv6PrefixSpecificationResponse[];
  /**
   * The number of IPv6 prefixes that Amazon Web Services automatically assigned to the network
   * interface.
   */
  ipv6PrefixCount?: number;
  /**
   * The primary IPv6 address of the network interface. When you enable an IPv6 GUA address to be a
   * primary IPv6, the first IPv6 GUA will be made the primary IPv6 address until the instance is
   * terminated or the network interface is detached. For more information about primary IPv6
   * addresses, see RunInstances.
   */
  primaryIpv6?: boolean;
  enaSrdSpecification?: LaunchTemplateEnaSrdSpecification;
  connectionTrackingSpecification?: ConnectionTrackingSpecification;
  /** The number of ENA queues created with the instance. */
  enaQueueCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateInstanceNetworkInterfaceSpecificationSchema: Schema<LaunchTemplateInstanceNetworkInterfaceSpecification> =
  s.object<LaunchTemplateInstanceNetworkInterfaceSpecification>(
    {
      associateCarrierIpAddress: s.optional(s.boolean()),
      associatePublicIpAddress: s.optional(s.boolean()),
      deleteOnTermination: s.optional(s.boolean()),
      description: s.optional(s.string()),
      deviceIndex: s.optional(s.int()),
      groups: s.optional(s.array(s.string())),
      interfaceType: s.optional(s.string()),
      ipv6AddressCount: s.optional(s.int()),
      ipv6Addresses: s.optional(s.array(s.lazy(() => instanceIpv6AddressSchema))),
      networkInterfaceId: s.optional(s.string()),
      privateIpAddress: s.optional(s.string()),
      privateIpAddresses: s.optional(s.array(s.lazy(() => privateIpAddressSpecificationSchema))),
      secondaryPrivateIpAddressCount: s.optional(s.int()),
      subnetId: s.optional(s.string()),
      networkCardIndex: s.optional(s.int()),
      ipv4Prefixes: s.optional(s.array(s.lazy(() => ipv4PrefixSpecificationResponseSchema))),
      ipv4PrefixCount: s.optional(s.int()),
      ipv6Prefixes: s.optional(s.array(s.lazy(() => ipv6PrefixSpecificationResponseSchema))),
      ipv6PrefixCount: s.optional(s.int()),
      primaryIpv6: s.optional(s.boolean()),
      enaSrdSpecification: s.optional(s.lazy(() => launchTemplateEnaSrdSpecificationSchema)),
      connectionTrackingSpecification: s.optional(s.lazy(() => connectionTrackingSpecificationSchema)),
      enaQueueCount: s.optional(s.int()),
      _keysMap: {
        associateCarrierIpAddress: "AssociateCarrierIpAddress",
        associatePublicIpAddress: "AssociatePublicIpAddress",
        deleteOnTermination: "DeleteOnTermination",
        description: "Description",
        deviceIndex: "DeviceIndex",
        groups: "Groups",
        interfaceType: "InterfaceType",
        ipv6AddressCount: "Ipv6AddressCount",
        ipv6Addresses: "Ipv6Addresses",
        networkInterfaceId: "NetworkInterfaceId",
        privateIpAddress: "PrivateIpAddress",
        privateIpAddresses: "PrivateIpAddresses",
        secondaryPrivateIpAddressCount: "SecondaryPrivateIpAddressCount",
        subnetId: "SubnetId",
        networkCardIndex: "NetworkCardIndex",
        ipv4Prefixes: "Ipv4Prefixes",
        ipv4PrefixCount: "Ipv4PrefixCount",
        ipv6Prefixes: "Ipv6Prefixes",
        ipv6PrefixCount: "Ipv6PrefixCount",
        primaryIpv6: "PrimaryIpv6",
        enaSrdSpecification: "EnaSrdSpecification",
        connectionTrackingSpecification: "ConnectionTrackingSpecification",
        enaQueueCount: "EnaQueueCount",
      },
    },
    { additionalProperties: s.json() },
  );
