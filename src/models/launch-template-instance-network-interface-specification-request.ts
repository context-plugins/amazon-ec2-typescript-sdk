import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionTrackingSpecificationRequestSchema,
  type ConnectionTrackingSpecificationRequest,
} from "./connection-tracking-specification-request.js";
import {
  enaSrdSpecificationRequestSchema,
  type EnaSrdSpecificationRequest,
} from "./ena-srd-specification-request.js";
import {
  instanceIpv6AddressRequestSchema,
  type InstanceIpv6AddressRequest,
} from "./instance-ipv6-address-request.js";
import {
  ipv4PrefixSpecificationRequestSchema,
  type Ipv4PrefixSpecificationRequest,
} from "./ipv4-prefix-specification-request.js";
import {
  ipv6PrefixSpecificationRequestSchema,
  type Ipv6PrefixSpecificationRequest,
} from "./ipv6-prefix-specification-request.js";
import {
  privateIpAddressSpecificationSchema,
  type PrivateIpAddressSpecification,
} from "./private-ip-address-specification.js";

export type LaunchTemplateInstanceNetworkInterfaceSpecificationRequest = {
  /**
   * Associates a Carrier IP address with eth0 for a new network interface. Use this option when you
   * launch an instance in a Wavelength Zone and want to associate a Carrier IP address with the
   * network interface. For more information about Carrier IP addresses, see Carrier IP addresses in
   * the Wavelength Developer Guide.
   */
  associateCarrierIpAddress?: boolean;
  /**
   * Associates a public IPv4 address with eth0 for a new network interface. Amazon Web Services
   * charges for all public IPv4 addresses, including public IPv4 addresses associated with running
   * instances and Elastic IP addresses. For more information, see the Public IPv4 Address tab on
   * the Amazon VPC pricing page.
   */
  associatePublicIpAddress?: boolean;
  /** Indicates whether the network interface is deleted when the instance is terminated. */
  deleteOnTermination?: boolean;
  /** A description for the network interface. */
  description?: string;
  /**
   * The device index for the network interface attachment. The primary network interface has a
   * device index of 0. Each network interface is of type interface, you must specify a device
   * index. If you create a launch template that includes secondary network interfaces but not a
   * primary network interface, then you must add a primary network interface as a launch parameter
   * when you launch an instance from the template.
   */
  deviceIndex?: number;
  /** The IDs of one or more security groups. */
  groups?: string[];
  /**
   * The type of network interface. To create an Elastic Fabric Adapter (EFA), specify efa or efa.
   * For more information, see Elastic Fabric Adapter for AI/ML and HPC workloads on Amazon EC2 in
   * the Amazon EC2 User Guide. If you are not creating an EFA, specify interface or omit this
   * parameter. If you specify efa-only, do not assign any IP addresses to the network interface.
   * EFA-only network interfaces do not support IP addresses. Valid values: interface | efa |
   * efa-only
   */
  interfaceType?: string;
  /**
   * The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects
   * the IPv6 addresses from the subnet range. You can't use this option if specifying specific IPv6
   * addresses.
   */
  ipv6AddressCount?: number;
  /**
   * One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. You can't
   * use this option if you're specifying a number of IPv6 addresses.
   */
  ipv6Addresses?: InstanceIpv6AddressRequest[];
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The primary private IPv4 address of the network interface. */
  privateIpAddress?: string;
  /** One or more private IPv4 addresses. */
  privateIpAddresses?: PrivateIpAddressSpecification[];
  /** The number of secondary private IPv4 addresses to assign to a network interface. */
  secondaryPrivateIpAddressCount?: number;
  /** The ID of the subnet for the network interface. */
  subnetId?: string;
  /**
   * The index of the network card. Some instance types support multiple network cards. The primary
   * network interface must be assigned to network card index 0. The default is network card index
   * 0.
   */
  networkCardIndex?: number;
  /**
   * One or more IPv4 prefixes to be assigned to the network interface. You cannot use this option
   * if you use the Ipv4PrefixCount option.
   */
  ipv4Prefixes?: Ipv4PrefixSpecificationRequest[];
  /**
   * The number of IPv4 prefixes to be automatically assigned to the network interface. You cannot
   * use this option if you use the Ipv4Prefix option.
   */
  ipv4PrefixCount?: number;
  /**
   * One or more IPv6 prefixes to be assigned to the network interface. You cannot use this option
   * if you use the Ipv6PrefixCount option.
   */
  ipv6Prefixes?: Ipv6PrefixSpecificationRequest[];
  /**
   * The number of IPv6 prefixes to be automatically assigned to the network interface. You cannot
   * use this option if you use the Ipv6Prefix option.
   */
  ipv6PrefixCount?: number;
  /**
   * The primary IPv6 address of the network interface. When you enable an IPv6 GUA address to be a
   * primary IPv6, the first IPv6 GUA will be made the primary IPv6 address until the instance is
   * terminated or the network interface is detached. For more information about primary IPv6
   * addresses, see RunInstances.
   */
  primaryIpv6?: boolean;
  enaSrdSpecification?: EnaSrdSpecificationRequest;
  connectionTrackingSpecification?: ConnectionTrackingSpecificationRequest;
  /** The number of ENA queues to be created with the instance. */
  enaQueueCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateInstanceNetworkInterfaceSpecificationRequestSchema: Schema<LaunchTemplateInstanceNetworkInterfaceSpecificationRequest> =
  s.object<LaunchTemplateInstanceNetworkInterfaceSpecificationRequest>(
    {
      associateCarrierIpAddress: s.optional(s.boolean()),
      associatePublicIpAddress: s.optional(s.boolean()),
      deleteOnTermination: s.optional(s.boolean()),
      description: s.optional(s.string()),
      deviceIndex: s.optional(s.int()),
      groups: s.optional(s.array(s.string())),
      interfaceType: s.optional(s.string()),
      ipv6AddressCount: s.optional(s.int()),
      ipv6Addresses: s.optional(s.array(s.lazy(() => instanceIpv6AddressRequestSchema))),
      networkInterfaceId: s.optional(s.string()),
      privateIpAddress: s.optional(s.string()),
      privateIpAddresses: s.optional(s.array(s.lazy(() => privateIpAddressSpecificationSchema))),
      secondaryPrivateIpAddressCount: s.optional(s.int()),
      subnetId: s.optional(s.string()),
      networkCardIndex: s.optional(s.int()),
      ipv4Prefixes: s.optional(s.array(s.lazy(() => ipv4PrefixSpecificationRequestSchema))),
      ipv4PrefixCount: s.optional(s.int()),
      ipv6Prefixes: s.optional(s.array(s.lazy(() => ipv6PrefixSpecificationRequestSchema))),
      ipv6PrefixCount: s.optional(s.int()),
      primaryIpv6: s.optional(s.boolean()),
      enaSrdSpecification: s.optional(s.lazy(() => enaSrdSpecificationRequestSchema)),
      connectionTrackingSpecification: s.optional(s.lazy(() => connectionTrackingSpecificationRequestSchema)),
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
