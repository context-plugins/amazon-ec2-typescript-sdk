import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledInstancesIpv6AddressSchema,
  type ScheduledInstancesIpv6Address,
} from "./scheduled-instances-ipv6-address.js";
import {
  scheduledInstancesPrivateIpAddressConfigSchema,
  type ScheduledInstancesPrivateIpAddressConfig,
} from "./scheduled-instances-private-ip-address-config.js";

export type ScheduledInstancesNetworkInterface = {
  /**
   * Indicates whether to assign a public IPv4 address to instances launched in a VPC. The public
   * IPv4 address can only be assigned to a network interface for eth0, and can only be assigned to
   * a new network interface, not an existing one. You cannot specify more than one network
   * interface in the request. If launching into a default subnet, the default value is true. Amazon
   * Web Services charges for all public IPv4 addresses, including public IPv4 addresses associated
   * with running instances and Elastic IP addresses. For more information, see the Public IPv4
   * Address tab on the Amazon VPC pricing page.
   */
  associatePublicIpAddress?: boolean;
  /** Indicates whether to delete the interface when the instance is terminated. */
  deleteOnTermination?: boolean;
  /** The description. */
  description?: string;
  /** The index of the device for the network interface attachment. */
  deviceIndex?: number;
  /** The IDs of the security groups. */
  groups?: string[];
  /**
   * The number of IPv6 addresses to assign to the network interface. The IPv6 addresses are
   * automatically selected from the subnet range.
   */
  ipv6AddressCount?: number;
  /** The specific IPv6 addresses from the subnet range. */
  ipv6Addresses?: ScheduledInstancesIpv6Address[];
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The IPv4 address of the network interface within the subnet. */
  privateIpAddress?: string;
  /** The private IPv4 addresses. */
  privateIpAddressConfigs?: ScheduledInstancesPrivateIpAddressConfig[];
  /** The number of secondary private IPv4 addresses. */
  secondaryPrivateIpAddressCount?: number;
  /** The ID of the subnet. */
  subnetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstancesNetworkInterfaceSchema: Schema<ScheduledInstancesNetworkInterface> =
  s.object<ScheduledInstancesNetworkInterface>(
    {
      associatePublicIpAddress: s.optional(s.boolean()),
      deleteOnTermination: s.optional(s.boolean()),
      description: s.optional(s.string()),
      deviceIndex: s.optional(s.int()),
      groups: s.optional(s.array(s.string())),
      ipv6AddressCount: s.optional(s.int()),
      ipv6Addresses: s.optional(s.array(s.lazy(() => scheduledInstancesIpv6AddressSchema))),
      networkInterfaceId: s.optional(s.string()),
      privateIpAddress: s.optional(s.string()),
      privateIpAddressConfigs: s.optional(
        s.array(s.lazy(() => scheduledInstancesPrivateIpAddressConfigSchema)),
      ),
      secondaryPrivateIpAddressCount: s.optional(s.int()),
      subnetId: s.optional(s.string()),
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
        privateIpAddressConfigs: "PrivateIpAddressConfigs",
        secondaryPrivateIpAddressCount: "SecondaryPrivateIpAddressCount",
        subnetId: "SubnetId",
      },
    },
    { additionalProperties: s.json() },
  );
