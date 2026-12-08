import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockPublicAccessStatesSchema, type BlockPublicAccessStates } from "./block-public-access-states.js";
import {
  privateDnsNameOptionsOnLaunchSchema,
  type PrivateDnsNameOptionsOnLaunch,
} from "./private-dns-name-options-on-launch.js";
import { stateSubnetSchema, type StateSubnet } from "./state-subnet.js";
import {
  subnetIpv6CidrBlockAssociationSchema,
  type SubnetIpv6CidrBlockAssociation,
} from "./subnet-ipv6-cidr-block-association.js";
import { tagSchema, type Tag } from "./tag.js";

export type Subnet = {
  /** The AZ ID of the subnet. */
  availabilityZoneId?: string;
  /**
   * Indicates the device position for local network interfaces in this subnet. For example, 1
   * indicates local network interfaces in this subnet are the secondary network interface (eth1).
   */
  enableLniAtDeviceIndex?: number;
  /**
   * Indicates whether a network interface created in this subnet (including a network interface
   * created by RunInstances) receives a customer-owned IPv4 address.
   */
  mapCustomerOwnedIpOnLaunch?: boolean;
  /** The customer-owned IPv4 address pool associated with the subnet. */
  customerOwnedIpv4Pool?: string;
  /** The ID of the Amazon Web Services account that owns the subnet. */
  ownerId?: string;
  /**
   * Indicates whether a network interface created in this subnet (including a network interface
   * created by RunInstances) receives an IPv6 address.
   */
  assignIpv6AddressOnCreation?: boolean;
  /** Information about the IPv6 CIDR blocks associated with the subnet. */
  ipv6CidrBlockAssociationSet?: SubnetIpv6CidrBlockAssociation[];
  /** Any tags assigned to the subnet. */
  tags?: Tag[];
  /** The Amazon Resource Name (ARN) of the subnet. */
  subnetArn?: string;
  /** The Amazon Resource Name (ARN) of the Outpost. */
  outpostArn?: string;
  /**
   * Indicates whether DNS queries made to the Amazon-provided DNS Resolver in this subnet should
   * return synthetic IPv6 addresses for IPv4-only destinations.
   */
  enableDns64?: boolean;
  /** Indicates whether this is an IPv6 only subnet. */
  ipv6Native?: boolean;
  privateDnsNameOptionsOnLaunch?: PrivateDnsNameOptionsOnLaunch;
  blockPublicAccessStates?: BlockPublicAccessStates;
  /**
   * Indicates if this is a subnet used with Amazon Elastic VMware Service (EVS). Possible values
   * are Elastic VMware Service or no value. For more information about Amazon EVS, see Amazon
   * Elastic VMware Service API Reference .
   */
  type?: string;
  /** The ID of the subnet. */
  subnetId?: string;
  /**
   * The current state of the subnet. failed: The underlying infrastructure to support the subnet
   * failed to provision as expected. failed-insufficient-capacity: The underlying infrastructure to
   * support the subnet failed to provision due to a shortage of EC2 instance capacity.
   */
  state?: StateSubnet;
  /** The ID of the VPC the subnet is in. */
  vpcId?: string;
  /** The IPv4 CIDR block assigned to the subnet. */
  cidrBlock?: string;
  /**
   * The number of unused private IPv4 addresses in the subnet. The IPv4 addresses for any stopped
   * instances are considered unavailable.
   */
  availableIpAddressCount?: number;
  /** The Availability Zone of the subnet. */
  availabilityZone?: string;
  /** Indicates whether this is the default subnet for the Availability Zone. */
  defaultForAz?: boolean;
  /**
   * Indicates whether instances launched in this subnet receive a public IPv4 address. Amazon Web
   * Services charges for all public IPv4 addresses, including public IPv4 addresses associated with
   * running instances and Elastic IP addresses. For more information, see the Public IPv4 Address
   * tab on the Amazon VPC pricing page.
   */
  mapPublicIpOnLaunch?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetSchema: Schema<Subnet> = s.object<Subnet>(
  {
    availabilityZoneId: s.optional(s.string()),
    enableLniAtDeviceIndex: s.optional(s.int()),
    mapCustomerOwnedIpOnLaunch: s.optional(s.boolean()),
    customerOwnedIpv4Pool: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    assignIpv6AddressOnCreation: s.optional(s.boolean()),
    ipv6CidrBlockAssociationSet: s.optional(s.array(s.lazy(() => subnetIpv6CidrBlockAssociationSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    subnetArn: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    enableDns64: s.optional(s.boolean()),
    ipv6Native: s.optional(s.boolean()),
    privateDnsNameOptionsOnLaunch: s.optional(s.lazy(() => privateDnsNameOptionsOnLaunchSchema)),
    blockPublicAccessStates: s.optional(s.lazy(() => blockPublicAccessStatesSchema)),
    type: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSubnetSchema)),
    vpcId: s.optional(s.string()),
    cidrBlock: s.optional(s.string()),
    availableIpAddressCount: s.optional(s.int()),
    availabilityZone: s.optional(s.string()),
    defaultForAz: s.optional(s.boolean()),
    mapPublicIpOnLaunch: s.optional(s.boolean()),
    _keysMap: {
      availabilityZoneId: "AvailabilityZoneId",
      enableLniAtDeviceIndex: "EnableLniAtDeviceIndex",
      mapCustomerOwnedIpOnLaunch: "MapCustomerOwnedIpOnLaunch",
      customerOwnedIpv4Pool: "CustomerOwnedIpv4Pool",
      ownerId: "OwnerId",
      assignIpv6AddressOnCreation: "AssignIpv6AddressOnCreation",
      ipv6CidrBlockAssociationSet: "Ipv6CidrBlockAssociationSet",
      tags: "Tags",
      subnetArn: "SubnetArn",
      outpostArn: "OutpostArn",
      enableDns64: "EnableDns64",
      ipv6Native: "Ipv6Native",
      privateDnsNameOptionsOnLaunch: "PrivateDnsNameOptionsOnLaunch",
      blockPublicAccessStates: "BlockPublicAccessStates",
      type: "Type",
      subnetId: "SubnetId",
      state: "State",
      vpcId: "VpcId",
      cidrBlock: "CidrBlock",
      availableIpAddressCount: "AvailableIpAddressCount",
      availabilityZone: "AvailabilityZone",
      defaultForAz: "DefaultForAz",
      mapPublicIpOnLaunch: "MapPublicIpOnLaunch",
    },
  },
  { additionalProperties: s.json() },
);
