import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateSubnetRequest = {
  /** @default "CreateSubnet" */
  action?: "CreateSubnet";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The tags to assign to the subnet. */
  tagSpecifications?: TagSpecification[];
  /**
   * The Availability Zone or Local Zone for the subnet. Default: Amazon Web Services selects one
   * for you. If you create more than one subnet in your VPC, we do not necessarily select a
   * different zone for each subnet. To create a subnet in a Local Zone, set this value to the Local
   * Zone ID, for example us-west-2-lax-1a. For information about the Regions that support Local
   * Zones, see Available Local Zones. To create a subnet in an Outpost, set this value to the
   * Availability Zone for the Outpost and specify the Outpost ARN.
   */
  availabilityZone?: string;
  /** The AZ ID or the Local Zone ID of the subnet. */
  availabilityZoneId?: string;
  /**
   * The IPv4 network range for the subnet, in CIDR notation. For example, 10.0.0.0/24. We modify
   * the specified CIDR block to its canonical form; for example, if you specify 100.68.0.18/18, we
   * modify it to 100.68.0.0/18. This parameter is not supported for an IPv6 only subnet.
   */
  cidrBlock?: string;
  /**
   * The IPv6 network range for the subnet, in CIDR notation. This parameter is required for an IPv6
   * only subnet.
   */
  ipv6CidrBlock?: string;
  /**
   * The Amazon Resource Name (ARN) of the Outpost. If you specify an Outpost ARN, you must also
   * specify the Availability Zone of the Outpost subnet.
   */
  outpostArn?: string;
  /** The ID of the VPC. */
  vpcId: string;
  /** Indicates whether to create an IPv6 only subnet. */
  ipv6Native?: boolean;
  /** An IPv4 IPAM pool ID for the subnet. */
  ipv4IpamPoolId?: string;
  /** An IPv4 netmask length for the subnet. */
  ipv4NetmaskLength?: number;
  /** An IPv6 IPAM pool ID for the subnet. */
  ipv6IpamPoolId?: string;
  /** An IPv6 netmask length for the subnet. */
  ipv6NetmaskLength?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateSubnetRequestSchema: Schema<ActionCreateSubnetRequest> =
  s.object<ActionCreateSubnetRequest>(
    {
      action: s.defaulted(s.literal("CreateSubnet"), "CreateSubnet"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      cidrBlock: s.optional(s.string()),
      ipv6CidrBlock: s.optional(s.string()),
      outpostArn: s.optional(s.string()),
      vpcId: s.string(),
      ipv6Native: s.optional(s.boolean()),
      ipv4IpamPoolId: s.optional(s.string()),
      ipv4NetmaskLength: s.optional(s.int()),
      ipv6IpamPoolId: s.optional(s.string()),
      ipv6NetmaskLength: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        tagSpecifications: "TagSpecifications",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        cidrBlock: "CidrBlock",
        ipv6CidrBlock: "Ipv6CidrBlock",
        outpostArn: "OutpostArn",
        vpcId: "VpcId",
        ipv6Native: "Ipv6Native",
        ipv4IpamPoolId: "Ipv4IpamPoolId",
        ipv4NetmaskLength: "Ipv4NetmaskLength",
        ipv6IpamPoolId: "Ipv6IpamPoolId",
        ipv6NetmaskLength: "Ipv6NetmaskLength",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
