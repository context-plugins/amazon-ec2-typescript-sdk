import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateVpcCidrBlockRequest = {
  /** @default "AssociateVpcCidrBlock" */
  action?: "AssociateVpcCidrBlock";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** An IPv4 CIDR block to associate with the VPC. */
  cidrBlock?: string;
  /**
   * The name of the location from which we advertise the IPV6 CIDR block. Use this parameter to
   * limit the CIDR block to this location. You must set AmazonProvidedIpv6CidrBlock to true to use
   * this parameter. You can have one IPv6 CIDR block association per network border group.
   */
  ipv6CidrBlockNetworkBorderGroup?: string;
  /** The ID of an IPv6 address pool from which to allocate the IPv6 CIDR block. */
  ipv6Pool?: string;
  /**
   * An IPv6 CIDR block from the IPv6 address pool. You must also specify Ipv6Pool in the request.
   * To let Amazon choose the IPv6 CIDR block for you, omit this parameter.
   */
  ipv6CidrBlock?: string;
  /**
   * Associate a CIDR allocated from an IPv4 IPAM pool to a VPC. For more information about Amazon
   * VPC IP Address Manager (IPAM), see What is IPAM? in the Amazon VPC IPAM User Guide.
   */
  ipv4IpamPoolId?: string;
  /**
   * The netmask length of the IPv4 CIDR you would like to associate from an Amazon VPC IP Address
   * Manager (IPAM) pool. For more information about IPAM, see What is IPAM? in the Amazon VPC IPAM
   * User Guide.
   */
  ipv4NetmaskLength?: number;
  /**
   * Associates a CIDR allocated from an IPv6 IPAM pool to a VPC. For more information about Amazon
   * VPC IP Address Manager (IPAM), see What is IPAM? in the Amazon VPC IPAM User Guide.
   */
  ipv6IpamPoolId?: string;
  /**
   * The netmask length of the IPv6 CIDR you would like to associate from an Amazon VPC IP Address
   * Manager (IPAM) pool. For more information about IPAM, see What is IPAM? in the Amazon VPC IPAM
   * User Guide.
   */
  ipv6NetmaskLength?: number;
  /** The ID of the VPC. */
  vpcId: string;
  /**
   * Requests an Amazon-provided IPv6 CIDR block with a /56 prefix length for the VPC. You cannot
   * specify the range of IPv6 addresses or the size of the CIDR block.
   */
  amazonProvidedIpv6CidrBlock?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateVpcCidrBlockRequestSchema: Schema<ActionAssociateVpcCidrBlockRequest> =
  s.object<ActionAssociateVpcCidrBlockRequest>(
    {
      action: s.defaulted(s.literal("AssociateVpcCidrBlock"), "AssociateVpcCidrBlock"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      cidrBlock: s.optional(s.string()),
      ipv6CidrBlockNetworkBorderGroup: s.optional(s.string()),
      ipv6Pool: s.optional(s.string()),
      ipv6CidrBlock: s.optional(s.string()),
      ipv4IpamPoolId: s.optional(s.string()),
      ipv4NetmaskLength: s.optional(s.int()),
      ipv6IpamPoolId: s.optional(s.string()),
      ipv6NetmaskLength: s.optional(s.int()),
      vpcId: s.string(),
      amazonProvidedIpv6CidrBlock: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        cidrBlock: "CidrBlock",
        ipv6CidrBlockNetworkBorderGroup: "Ipv6CidrBlockNetworkBorderGroup",
        ipv6Pool: "Ipv6Pool",
        ipv6CidrBlock: "Ipv6CidrBlock",
        ipv4IpamPoolId: "Ipv4IpamPoolId",
        ipv4NetmaskLength: "Ipv4NetmaskLength",
        ipv6IpamPoolId: "Ipv6IpamPoolId",
        ipv6NetmaskLength: "Ipv6NetmaskLength",
        vpcId: "VpcId",
        amazonProvidedIpv6CidrBlock: "AmazonProvidedIpv6CidrBlock",
      },
    },
    { additionalProperties: s.json() },
  );
