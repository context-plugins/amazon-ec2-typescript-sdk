import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionTrackingSpecificationRequestSchema,
  type ConnectionTrackingSpecificationRequest,
} from "./connection-tracking-specification-request.js";
import { instanceIpv6AddressSchema, type InstanceIpv6Address } from "./instance-ipv6-address.js";
import {
  interfaceTypeAmazonElasticComputeCloudNetworkInterfaceApiSchema,
  type InterfaceTypeAmazonElasticComputeCloudNetworkInterfaceApi,
} from "./interface-type-amazon-elastic-compute-cloud-network-interface-api.js";
import {
  ipv4PrefixSpecificationRequestSchema,
  type Ipv4PrefixSpecificationRequest,
} from "./ipv4-prefix-specification-request.js";
import {
  ipv6PrefixSpecificationRequestSchema,
  type Ipv6PrefixSpecificationRequest,
} from "./ipv6-prefix-specification-request.js";
import { operatorRequestSchema, type OperatorRequest } from "./operator-request.js";
import {
  privateIpAddressSpecificationSchema,
  type PrivateIpAddressSpecification,
} from "./private-ip-address-specification.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateNetworkInterfaceRequest = {
  /** @default "CreateNetworkInterface" */
  action?: "CreateNetworkInterface";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IPv4 prefixes assigned to the network interface. You can't specify IPv4 prefixes if you've
   * specified one of the following: a count of IPv4 prefixes, specific private IPv4 addresses, or a
   * count of private IPv4 addresses.
   */
  ipv4Prefixes?: Ipv4PrefixSpecificationRequest[];
  /**
   * The number of IPv4 prefixes that Amazon Web Services automatically assigns to the network
   * interface. You can't specify a count of IPv4 prefixes if you've specified one of the following:
   * specific IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4 addresses.
   */
  ipv4PrefixCount?: number;
  /**
   * The IPv6 prefixes assigned to the network interface. You can't specify IPv6 prefixes if you've
   * specified one of the following: a count of IPv6 prefixes, specific IPv6 addresses, or a count
   * of IPv6 addresses.
   */
  ipv6Prefixes?: Ipv6PrefixSpecificationRequest[];
  /**
   * The number of IPv6 prefixes that Amazon Web Services automatically assigns to the network
   * interface. You can't specify a count of IPv6 prefixes if you've specified one of the following:
   * specific IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.
   */
  ipv6PrefixCount?: number;
  /**
   * The type of network interface. The default is interface. If you specify efa-only, do not assign
   * any IP addresses to the network interface. EFA-only network interfaces do not support IP
   * addresses. The only supported values are interface, efa, efa-only, and trunk.
   */
  interfaceType?: InterfaceTypeAmazonElasticComputeCloudNetworkInterfaceApi;
  /** The tags to apply to the new network interface. */
  tagSpecifications?: TagSpecification[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * If you’re creating a network interface in a dual-stack or IPv6-only subnet, you have the option
   * to assign a primary IPv6 IP address. A primary IPv6 address is an IPv6 GUA address associated
   * with an ENI that you have enabled to use a primary IPv6 address. Use this option if the
   * instance that this ENI will be attached to relies on its IPv6 address not changing. Amazon Web
   * Services will automatically assign an IPv6 address associated with the ENI attached to your
   * instance to be the primary IPv6 address. Once you enable an IPv6 GUA address to be a primary
   * IPv6, you cannot disable it. When you enab
   */
  enablePrimaryIpv6?: boolean;
  connectionTrackingSpecification?: ConnectionTrackingSpecificationRequest;
  operator?: OperatorRequest;
  /** The ID of the subnet to associate with the network interface. */
  subnetId: string;
  /** A description for the network interface. */
  description?: string;
  /**
   * The primary private IPv4 address of the network interface. If you don't specify an IPv4
   * address, Amazon EC2 selects one for you from the subnet's IPv4 CIDR range. If you specify an IP
   * address, you cannot indicate any IP addresses specified in privateIpAddresses as primary (only
   * one IP address can be designated as primary).
   */
  privateIpAddress?: string;
  /** The IDs of the security groups. */
  groups?: string[];
  /**
   * The private IPv4 addresses. You can't specify private IPv4 addresses if you've specified one of
   * the following: a count of private IPv4 addresses, specific IPv4 prefixes, or a count of IPv4
   * prefixes.
   */
  privateIpAddresses?: PrivateIpAddressSpecification[];
  /**
   * The number of secondary private IPv4 addresses to assign to a network interface. When you
   * specify a number of secondary IPv4 addresses, Amazon EC2 selects these IP addresses within the
   * subnet's IPv4 CIDR range. You can't specify this option and specify more than one private IP
   * address using privateIpAddresses. You can't specify a count of private IPv4 addresses if you've
   * specified one of the following: specific private IPv4 addresses, specific IPv4 prefixes, or a
   * count of IPv4 prefixes.
   */
  secondaryPrivateIpAddressCount?: number;
  /**
   * The IPv6 addresses from the IPv6 CIDR block range of your subnet. You can't specify IPv6
   * addresses using this parameter if you've specified one of the following: a count of IPv6
   * addresses, specific IPv6 prefixes, or a count of IPv6 prefixes.
   */
  ipv6Addresses?: InstanceIpv6Address[];
  /**
   * The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects
   * the IPv6 addresses from the subnet range. You can't specify a count of IPv6 addresses using
   * this parameter if you've specified one of the following: specific IPv6 addresses, specific IPv6
   * prefixes, or a count of IPv6 prefixes. If your subnet has the AssignIpv6AddressOnCreation
   * attribute set, you can override that setting by specifying 0 as the IPv6 address count.
   */
  ipv6AddressCount?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateNetworkInterfaceRequestSchema: Schema<ActionCreateNetworkInterfaceRequest> =
  s.object<ActionCreateNetworkInterfaceRequest>(
    {
      action: s.defaulted(s.literal("CreateNetworkInterface"), "CreateNetworkInterface"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      ipv4Prefixes: s.optional(s.array(s.lazy(() => ipv4PrefixSpecificationRequestSchema))),
      ipv4PrefixCount: s.optional(s.int()),
      ipv6Prefixes: s.optional(s.array(s.lazy(() => ipv6PrefixSpecificationRequestSchema))),
      ipv6PrefixCount: s.optional(s.int()),
      interfaceType: s.optional(
        s.lazy(() => interfaceTypeAmazonElasticComputeCloudNetworkInterfaceApiSchema),
      ),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      enablePrimaryIpv6: s.optional(s.boolean()),
      connectionTrackingSpecification: s.optional(s.lazy(() => connectionTrackingSpecificationRequestSchema)),
      operator: s.optional(s.lazy(() => operatorRequestSchema)),
      subnetId: s.string(),
      description: s.optional(s.string()),
      privateIpAddress: s.optional(s.string()),
      groups: s.optional(s.array(s.string())),
      privateIpAddresses: s.optional(s.array(s.lazy(() => privateIpAddressSpecificationSchema))),
      secondaryPrivateIpAddressCount: s.optional(s.int()),
      ipv6Addresses: s.optional(s.array(s.lazy(() => instanceIpv6AddressSchema))),
      ipv6AddressCount: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        ipv4Prefixes: "Ipv4Prefixes",
        ipv4PrefixCount: "Ipv4PrefixCount",
        ipv6Prefixes: "Ipv6Prefixes",
        ipv6PrefixCount: "Ipv6PrefixCount",
        interfaceType: "InterfaceType",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        enablePrimaryIpv6: "EnablePrimaryIpv6",
        connectionTrackingSpecification: "ConnectionTrackingSpecification",
        operator: "Operator",
        subnetId: "SubnetId",
        description: "Description",
        privateIpAddress: "PrivateIpAddress",
        groups: "Groups",
        privateIpAddresses: "PrivateIpAddresses",
        secondaryPrivateIpAddressCount: "SecondaryPrivateIpAddressCount",
        ipv6Addresses: "Ipv6Addresses",
        ipv6AddressCount: "Ipv6AddressCount",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
