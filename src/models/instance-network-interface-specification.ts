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
import { instanceIpv6AddressSchema, type InstanceIpv6Address } from "./instance-ipv6-address.js";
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

export type InstanceNetworkInterfaceSpecification = {
  /**
   * Indicates whether to assign a public IPv4 address to an instance you launch in a VPC. The
   * public IP address can only be assigned to a network interface for eth0, and can only be
   * assigned to a new network interface, not an existing one. You cannot specify more than one
   * network interface in the request. If launching into a default subnet, the default value is
   * true. Amazon Web Services charges for all public IPv4 addresses, including public IPv4
   * addresses associated with running instances and Elastic IP addresses. For more information, see
   * the Public IPv4 Address tab on the Amazon VPC pricing pag
   */
  associatePublicIpAddress?: boolean;
  /**
   * If set to true, the interface is deleted when the instance is terminated. You can specify true
   * only if creating a new network interface when launching an instance.
   */
  deleteOnTermination?: boolean;
  /**
   * The description of the network interface. Applies only if creating a network interface when
   * launching an instance.
   */
  description?: string;
  /**
   * The position of the network interface in the attachment order. A primary network interface has
   * a device index of 0. If you specify a network interface when launching an instance, you must
   * specify the device index.
   */
  deviceIndex?: number;
  /**
   * The IDs of the security groups for the network interface. Applies only if creating a network
   * interface when launching an instance.
   */
  groups?: string[];
  /**
   * A number of IPv6 addresses to assign to the network interface. Amazon EC2 chooses the IPv6
   * addresses from the range of the subnet. You cannot specify this option and the option to assign
   * specific IPv6 addresses in the same request. You can specify this option if you've specified a
   * minimum number of instances to launch.
   */
  ipv6AddressCount?: number;
  /**
   * The IPv6 addresses to assign to the network interface. You cannot specify this option and the
   * option to assign a number of IPv6 addresses in the same request. You cannot specify this option
   * if you've specified a minimum number of instances to launch.
   */
  ipv6Addresses?: InstanceIpv6Address[];
  /**
   * The ID of the network interface. If you are creating a Spot Fleet, omit this parameter because
   * you can’t specify a network interface ID in a launch specification.
   */
  networkInterfaceId?: string;
  /**
   * The private IPv4 address of the network interface. Applies only if creating a network interface
   * when launching an instance. You cannot specify this option if you're launching more than one
   * instance in a RunInstances request.
   */
  privateIpAddress?: string;
  /**
   * The private IPv4 addresses to assign to the network interface. Only one private IPv4 address
   * can be designated as primary. You cannot specify this option if you're launching more than one
   * instance in a RunInstances request.
   */
  privateIpAddresses?: PrivateIpAddressSpecification[];
  /**
   * The number of secondary private IPv4 addresses. You can’t specify this parameter and also
   * specify a secondary private IP address using the PrivateIpAddress parameter.
   */
  secondaryPrivateIpAddressCount?: number;
  /**
   * The ID of the subnet associated with the network interface. Applies only if creating a network
   * interface when launching an instance.
   */
  subnetId?: string;
  /**
   * Indicates whether to assign a carrier IP address to the network interface. You can only assign
   * a carrier IP address to a network interface that is in a subnet in a Wavelength Zone. For more
   * information about carrier IP addresses, see Carrier IP address in the Amazon Web Services
   * Wavelength Developer Guide.
   */
  associateCarrierIpAddress?: boolean;
  /**
   * The type of network interface. If you specify efa-only, do not assign any IP addresses to the
   * network interface. EFA-only network interfaces do not support IP addresses. Valid values:
   * interface | efa | efa-only
   */
  interfaceType?: string;
  /**
   * The index of the network card. Some instance types support multiple network cards. The primary
   * network interface must be assigned to network card index 0. The default is network card index
   * 0. If you are using RequestSpotInstances to create Spot Instances, omit this parameter because
   * you can’t specify the network card index when using this API. To specify the network card
   * index, use RunInstances.
   */
  networkCardIndex?: number;
  /**
   * The IPv4 delegated prefixes to be assigned to the network interface. You cannot use this option
   * if you use the Ipv4PrefixCount option.
   */
  ipv4Prefixes?: Ipv4PrefixSpecificationRequest[];
  /**
   * The number of IPv4 delegated prefixes to be automatically assigned to the network interface.
   * You cannot use this option if you use the Ipv4Prefix option.
   */
  ipv4PrefixCount?: number;
  /**
   * The IPv6 delegated prefixes to be assigned to the network interface. You cannot use this option
   * if you use the Ipv6PrefixCount option.
   */
  ipv6Prefixes?: Ipv6PrefixSpecificationRequest[];
  /**
   * The number of IPv6 delegated prefixes to be automatically assigned to the network interface.
   * You cannot use this option if you use the Ipv6Prefix option.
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

export const instanceNetworkInterfaceSpecificationSchema: Schema<InstanceNetworkInterfaceSpecification> =
  s.object<InstanceNetworkInterfaceSpecification>(
    {
      associatePublicIpAddress: s.optional(s.boolean()),
      deleteOnTermination: s.optional(s.boolean()),
      description: s.optional(s.string()),
      deviceIndex: s.optional(s.int()),
      groups: s.optional(s.array(s.string())),
      ipv6AddressCount: s.optional(s.int()),
      ipv6Addresses: s.optional(s.array(s.lazy(() => instanceIpv6AddressSchema))),
      networkInterfaceId: s.optional(s.string()),
      privateIpAddress: s.optional(s.string()),
      privateIpAddresses: s.optional(s.array(s.lazy(() => privateIpAddressSpecificationSchema))),
      secondaryPrivateIpAddressCount: s.optional(s.int()),
      subnetId: s.optional(s.string()),
      associateCarrierIpAddress: s.optional(s.boolean()),
      interfaceType: s.optional(s.string()),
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
        associatePublicIpAddress: "AssociatePublicIpAddress",
        deleteOnTermination: "DeleteOnTermination",
        description: "Description",
        deviceIndex: "DeviceIndex",
        groups: "Groups",
        ipv6AddressCount: "Ipv6AddressCount",
        ipv6Addresses: "Ipv6Addresses",
        networkInterfaceId: "NetworkInterfaceId",
        privateIpAddress: "PrivateIpAddress",
        privateIpAddresses: "PrivateIpAddresses",
        secondaryPrivateIpAddressCount: "SecondaryPrivateIpAddressCount",
        subnetId: "SubnetId",
        associateCarrierIpAddress: "AssociateCarrierIpAddress",
        interfaceType: "InterfaceType",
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
