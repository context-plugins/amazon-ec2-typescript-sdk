import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionTrackingSpecificationResponseSchema,
  type ConnectionTrackingSpecificationResponse,
} from "./connection-tracking-specification-response.js";
import { groupIdentifierSchema, type GroupIdentifier } from "./group-identifier.js";
import { instanceIpv4PrefixSchema, type InstanceIpv4Prefix } from "./instance-ipv4-prefix.js";
import { instanceIpv6AddressSchema, type InstanceIpv6Address } from "./instance-ipv6-address.js";
import { instanceIpv6PrefixSchema, type InstanceIpv6Prefix } from "./instance-ipv6-prefix.js";
import {
  instanceNetworkInterfaceAssociationSchema,
  type InstanceNetworkInterfaceAssociation,
} from "./instance-network-interface-association.js";
import {
  instanceNetworkInterfaceAttachmentSchema,
  type InstanceNetworkInterfaceAttachment,
} from "./instance-network-interface-attachment.js";
import {
  instancePrivateIpAddressSchema,
  type InstancePrivateIpAddress,
} from "./instance-private-ip-address.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import {
  statusInstanceNetworkInterfaceSchema,
  type StatusInstanceNetworkInterface,
} from "./status-instance-network-interface.js";

export type InstanceNetworkInterface = {
  association?: InstanceNetworkInterfaceAssociation;
  attachment?: InstanceNetworkInterfaceAttachment;
  /** The description. */
  description?: string;
  /** The security groups. */
  groups?: GroupIdentifier[];
  /** The IPv6 addresses associated with the network interface. */
  ipv6Addresses?: InstanceIpv6Address[];
  /** The MAC address. */
  macAddress?: string;
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The ID of the Amazon Web Services account that created the network interface. */
  ownerId?: string;
  /** The private DNS name. */
  privateDnsName?: string;
  /** The IPv4 address of the network interface within the subnet. */
  privateIpAddress?: string;
  /** The private IPv4 addresses associated with the network interface. */
  privateIpAddresses?: InstancePrivateIpAddress[];
  /** Indicates whether source/destination checking is enabled. */
  sourceDestCheck?: boolean;
  /** The status of the network interface. */
  status?: StatusInstanceNetworkInterface;
  /** The ID of the subnet. */
  subnetId?: string;
  /** The ID of the VPC. */
  vpcId?: string;
  /** The type of network interface. Valid values: interface | efa | efa-only | evs | trunk */
  interfaceType?: string;
  /** The IPv4 delegated prefixes that are assigned to the network interface. */
  ipv4Prefixes?: InstanceIpv4Prefix[];
  /** The IPv6 delegated prefixes that are assigned to the network interface. */
  ipv6Prefixes?: InstanceIpv6Prefix[];
  connectionTrackingConfiguration?: ConnectionTrackingSpecificationResponse;
  operator?: OperatorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceNetworkInterfaceSchema: Schema<InstanceNetworkInterface> =
  s.object<InstanceNetworkInterface>(
    {
      association: s.optional(s.lazy(() => instanceNetworkInterfaceAssociationSchema)),
      attachment: s.optional(s.lazy(() => instanceNetworkInterfaceAttachmentSchema)),
      description: s.optional(s.string()),
      groups: s.optional(s.array(s.lazy(() => groupIdentifierSchema))),
      ipv6Addresses: s.optional(s.array(s.lazy(() => instanceIpv6AddressSchema))),
      macAddress: s.optional(s.string()),
      networkInterfaceId: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      privateDnsName: s.optional(s.string()),
      privateIpAddress: s.optional(s.string()),
      privateIpAddresses: s.optional(s.array(s.lazy(() => instancePrivateIpAddressSchema))),
      sourceDestCheck: s.optional(s.boolean()),
      status: s.optional(s.lazy(() => statusInstanceNetworkInterfaceSchema)),
      subnetId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      interfaceType: s.optional(s.string()),
      ipv4Prefixes: s.optional(s.array(s.lazy(() => instanceIpv4PrefixSchema))),
      ipv6Prefixes: s.optional(s.array(s.lazy(() => instanceIpv6PrefixSchema))),
      connectionTrackingConfiguration: s.optional(
        s.lazy(() => connectionTrackingSpecificationResponseSchema),
      ),
      operator: s.optional(s.lazy(() => operatorResponseSchema)),
      _keysMap: {
        association: "Association",
        attachment: "Attachment",
        description: "Description",
        groups: "Groups",
        ipv6Addresses: "Ipv6Addresses",
        macAddress: "MacAddress",
        networkInterfaceId: "NetworkInterfaceId",
        ownerId: "OwnerId",
        privateDnsName: "PrivateDnsName",
        privateIpAddress: "PrivateIpAddress",
        privateIpAddresses: "PrivateIpAddresses",
        sourceDestCheck: "SourceDestCheck",
        status: "Status",
        subnetId: "SubnetId",
        vpcId: "VpcId",
        interfaceType: "InterfaceType",
        ipv4Prefixes: "Ipv4Prefixes",
        ipv6Prefixes: "Ipv6Prefixes",
        connectionTrackingConfiguration: "ConnectionTrackingConfiguration",
        operator: "Operator",
      },
    },
    { additionalProperties: s.json() },
  );
