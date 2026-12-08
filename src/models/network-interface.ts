import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionTrackingConfigurationSchema,
  type ConnectionTrackingConfiguration,
} from "./connection-tracking-configuration.js";
import { groupIdentifierSchema, type GroupIdentifier } from "./group-identifier.js";
import {
  interfaceTypeNetworkInterfaceSchema,
  type InterfaceTypeNetworkInterface,
} from "./interface-type-network-interface.js";
import { ipv4PrefixSpecificationSchema, type Ipv4PrefixSpecification } from "./ipv4-prefix-specification.js";
import { ipv6PrefixSpecificationSchema, type Ipv6PrefixSpecification } from "./ipv6-prefix-specification.js";
import {
  networkInterfaceAssociationSchema,
  type NetworkInterfaceAssociation,
} from "./network-interface-association.js";
import {
  networkInterfaceAttachmentSchema,
  type NetworkInterfaceAttachment,
} from "./network-interface-attachment.js";
import {
  networkInterfaceIpv6AddressSchema,
  type NetworkInterfaceIpv6Address,
} from "./network-interface-ipv6-address.js";
import {
  networkInterfacePrivateIpAddressSchema,
  type NetworkInterfacePrivateIpAddress,
} from "./network-interface-private-ip-address.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import { publicIpDnsNameOptionsSchema, type PublicIpDnsNameOptions } from "./public-ip-dns-name-options.js";
import { statusNetworkInterfaceSchema, type StatusNetworkInterface } from "./status-network-interface.js";
import { tagSchema, type Tag } from "./tag.js";

export type NetworkInterface = {
  association?: NetworkInterfaceAssociation;
  attachment?: NetworkInterfaceAttachment;
  /** The Availability Zone. */
  availabilityZone?: string;
  connectionTrackingConfiguration?: ConnectionTrackingConfiguration;
  /** A description. */
  description?: string;
  /** Any security groups for the network interface. */
  groups?: GroupIdentifier[];
  /** The type of network interface. */
  interfaceType?: InterfaceTypeNetworkInterface;
  /** The IPv6 addresses associated with the network interface. */
  ipv6Addresses?: NetworkInterfaceIpv6Address[];
  /** The MAC address. */
  macAddress?: string;
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The Amazon Resource Name (ARN) of the Outpost. */
  outpostArn?: string;
  /** The Amazon Web Services account ID of the owner of the network interface. */
  ownerId?: string;
  /**
   * The private hostname. For more information, see EC2 instance hostnames, DNS names, and domains
   * in the Amazon EC2 User Guide.
   */
  privateDnsName?: string;
  /**
   * A public hostname. For more information, see EC2 instance hostnames, DNS names, and domains in
   * the Amazon EC2 User Guide.
   */
  publicDnsName?: string;
  publicIpDnsNameOptions?: PublicIpDnsNameOptions;
  /** The IPv4 address of the network interface within the subnet. */
  privateIpAddress?: string;
  /** The private IPv4 addresses associated with the network interface. */
  privateIpAddresses?: NetworkInterfacePrivateIpAddress[];
  /** The IPv4 prefixes that are assigned to the network interface. */
  ipv4Prefixes?: Ipv4PrefixSpecification[];
  /** The IPv6 prefixes that are assigned to the network interface. */
  ipv6Prefixes?: Ipv6PrefixSpecification[];
  /**
   * The alias or Amazon Web Services account ID of the principal or service that created the
   * network interface.
   */
  requesterId?: string;
  /** Indicates whether the network interface is being managed by Amazon Web Services. */
  requesterManaged?: boolean;
  /** Indicates whether source/destination checking is enabled. */
  sourceDestCheck?: boolean;
  /** The status of the network interface. */
  status?: StatusNetworkInterface;
  /** The ID of the subnet. */
  subnetId?: string;
  /** Any tags assigned to the network interface. */
  tagSet?: Tag[];
  /** The ID of the VPC. */
  vpcId?: string;
  /**
   * Indicates whether a network interface with an IPv6 address is unreachable from the public
   * internet. If the value is true, inbound traffic from the internet is dropped and you cannot
   * assign an elastic IP address to the network interface. The network interface is reachable from
   * peered VPCs and resources connected through a transit gateway, including on-premises networks.
   */
  denyAllIgwTraffic?: boolean;
  /** Indicates whether this is an IPv6 only network interface. */
  ipv6Native?: boolean;
  /** The IPv6 globally unique address associated with the network interface. */
  ipv6Address?: string;
  operator?: OperatorResponse;
  /** The subnets associated with this network interface. */
  associatedSubnets?: string[];
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceSchema: Schema<NetworkInterface> = s.object<NetworkInterface>(
  {
    association: s.optional(s.lazy(() => networkInterfaceAssociationSchema)),
    attachment: s.optional(s.lazy(() => networkInterfaceAttachmentSchema)),
    availabilityZone: s.optional(s.string()),
    connectionTrackingConfiguration: s.optional(s.lazy(() => connectionTrackingConfigurationSchema)),
    description: s.optional(s.string()),
    groups: s.optional(s.array(s.lazy(() => groupIdentifierSchema))),
    interfaceType: s.optional(s.lazy(() => interfaceTypeNetworkInterfaceSchema)),
    ipv6Addresses: s.optional(s.array(s.lazy(() => networkInterfaceIpv6AddressSchema))),
    macAddress: s.optional(s.string()),
    networkInterfaceId: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    privateDnsName: s.optional(s.string()),
    publicDnsName: s.optional(s.string()),
    publicIpDnsNameOptions: s.optional(s.lazy(() => publicIpDnsNameOptionsSchema)),
    privateIpAddress: s.optional(s.string()),
    privateIpAddresses: s.optional(s.array(s.lazy(() => networkInterfacePrivateIpAddressSchema))),
    ipv4Prefixes: s.optional(s.array(s.lazy(() => ipv4PrefixSpecificationSchema))),
    ipv6Prefixes: s.optional(s.array(s.lazy(() => ipv6PrefixSpecificationSchema))),
    requesterId: s.optional(s.string()),
    requesterManaged: s.optional(s.boolean()),
    sourceDestCheck: s.optional(s.boolean()),
    status: s.optional(s.lazy(() => statusNetworkInterfaceSchema)),
    subnetId: s.optional(s.string()),
    tagSet: s.optional(s.array(s.lazy(() => tagSchema))),
    vpcId: s.optional(s.string()),
    denyAllIgwTraffic: s.optional(s.boolean()),
    ipv6Native: s.optional(s.boolean()),
    ipv6Address: s.optional(s.string()),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    associatedSubnets: s.optional(s.array(s.string())),
    availabilityZoneId: s.optional(s.string()),
    _keysMap: {
      association: "Association",
      attachment: "Attachment",
      availabilityZone: "AvailabilityZone",
      connectionTrackingConfiguration: "ConnectionTrackingConfiguration",
      description: "Description",
      groups: "Groups",
      interfaceType: "InterfaceType",
      ipv6Addresses: "Ipv6Addresses",
      macAddress: "MacAddress",
      networkInterfaceId: "NetworkInterfaceId",
      outpostArn: "OutpostArn",
      ownerId: "OwnerId",
      privateDnsName: "PrivateDnsName",
      publicDnsName: "PublicDnsName",
      publicIpDnsNameOptions: "PublicIpDnsNameOptions",
      privateIpAddress: "PrivateIpAddress",
      privateIpAddresses: "PrivateIpAddresses",
      ipv4Prefixes: "Ipv4Prefixes",
      ipv6Prefixes: "Ipv6Prefixes",
      requesterId: "RequesterId",
      requesterManaged: "RequesterManaged",
      sourceDestCheck: "SourceDestCheck",
      status: "Status",
      subnetId: "SubnetId",
      tagSet: "TagSet",
      vpcId: "VpcId",
      denyAllIgwTraffic: "DenyAllIgwTraffic",
      ipv6Native: "Ipv6Native",
      ipv6Address: "Ipv6Address",
      operator: "Operator",
      associatedSubnets: "AssociatedSubnets",
      availabilityZoneId: "AvailabilityZoneId",
    },
  },
  { additionalProperties: s.json() },
);
