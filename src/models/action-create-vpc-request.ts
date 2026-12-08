import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTenancyAmazonElasticComputeCloudVpcApiSchema,
  type InstanceTenancyAmazonElasticComputeCloudVpcApi,
} from "./instance-tenancy-amazon-elastic-compute-cloud-vpc-api.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  vpcEncryptionControlConfigurationSchema,
  type VpcEncryptionControlConfiguration,
} from "./vpc-encryption-control-configuration.js";

export type ActionCreateVpcRequest = {
  /** @default "CreateVpc" */
  action?: "CreateVpc";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IPv4 network range for the VPC, in CIDR notation. For example, 10.0.0.0/16. We modify the
   * specified CIDR block to its canonical form; for example, if you specify 100.68.0.18/18, we
   * modify it to 100.68.0.0/18.
   */
  cidrBlock?: string;
  /** The ID of an IPv6 address pool from which to allocate the IPv6 CIDR block. */
  ipv6Pool?: string;
  /**
   * The IPv6 CIDR block from the IPv6 address pool. You must also specify Ipv6Pool in the request.
   * To let Amazon choose the IPv6 CIDR block for you, omit this parameter.
   */
  ipv6CidrBlock?: string;
  /**
   * The ID of an IPv4 IPAM pool you want to use for allocating this VPC's CIDR. For more
   * information, see What is IPAM? in the Amazon VPC IPAM User Guide.
   */
  ipv4IpamPoolId?: string;
  /**
   * The netmask length of the IPv4 CIDR you want to allocate to this VPC from an Amazon VPC IP
   * Address Manager (IPAM) pool. For more information about IPAM, see What is IPAM? in the Amazon
   * VPC IPAM User Guide.
   */
  ipv4NetmaskLength?: number;
  /**
   * The ID of an IPv6 IPAM pool which will be used to allocate this VPC an IPv6 CIDR. IPAM is a VPC
   * feature that you can use to automate your IP address management workflows including assigning,
   * tracking, troubleshooting, and auditing IP addresses across Amazon Web Services Regions and
   * accounts throughout your Amazon Web Services Organization. For more information, see What is
   * IPAM? in the Amazon VPC IPAM User Guide.
   */
  ipv6IpamPoolId?: string;
  /**
   * The netmask length of the IPv6 CIDR you want to allocate to this VPC from an Amazon VPC IP
   * Address Manager (IPAM) pool. For more information about IPAM, see What is IPAM? in the Amazon
   * VPC IPAM User Guide.
   */
  ipv6NetmaskLength?: number;
  /**
   * The name of the location from which we advertise the IPV6 CIDR block. Use this parameter to
   * limit the address to this location. You must set AmazonProvidedIpv6CidrBlock to true to use
   * this parameter.
   */
  ipv6CidrBlockNetworkBorderGroup?: string;
  vpcEncryptionControl?: VpcEncryptionControlConfiguration;
  /** The tags to assign to the VPC. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The tenancy options for instances launched into the VPC. For default, instances are launched
   * with shared tenancy by default. You can launch instances with any tenancy into a shared tenancy
   * VPC. For dedicated, instances are launched as dedicated tenancy instances by default. You can
   * only launch instances with a tenancy of dedicated or host into a dedicated tenancy VPC.
   * Important: The host value cannot be used with this parameter. Use the default or dedicated
   * values only. Default: default
   */
  instanceTenancy?: InstanceTenancyAmazonElasticComputeCloudVpcApi;
  /**
   * Requests an Amazon-provided IPv6 CIDR block with a /56 prefix length for the VPC. You cannot
   * specify the range of IP addresses, or the size of the CIDR block.
   */
  amazonProvidedIpv6CidrBlock?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVpcRequestSchema: Schema<ActionCreateVpcRequest> = s.object<ActionCreateVpcRequest>(
  {
    action: s.defaulted(s.literal("CreateVpc"), "CreateVpc"),
    version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
    cidrBlock: s.optional(s.string()),
    ipv6Pool: s.optional(s.string()),
    ipv6CidrBlock: s.optional(s.string()),
    ipv4IpamPoolId: s.optional(s.string()),
    ipv4NetmaskLength: s.optional(s.int()),
    ipv6IpamPoolId: s.optional(s.string()),
    ipv6NetmaskLength: s.optional(s.int()),
    ipv6CidrBlockNetworkBorderGroup: s.optional(s.string()),
    vpcEncryptionControl: s.optional(s.lazy(() => vpcEncryptionControlConfigurationSchema)),
    tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
    dryRun: s.optional(s.boolean()),
    instanceTenancy: s.optional(s.lazy(() => instanceTenancyAmazonElasticComputeCloudVpcApiSchema)),
    amazonProvidedIpv6CidrBlock: s.optional(s.boolean()),
    _keysMap: {
      action: "Action",
      version: "Version",
      cidrBlock: "CidrBlock",
      ipv6Pool: "Ipv6Pool",
      ipv6CidrBlock: "Ipv6CidrBlock",
      ipv4IpamPoolId: "Ipv4IpamPoolId",
      ipv4NetmaskLength: "Ipv4NetmaskLength",
      ipv6IpamPoolId: "Ipv6IpamPoolId",
      ipv6NetmaskLength: "Ipv6NetmaskLength",
      ipv6CidrBlockNetworkBorderGroup: "Ipv6CidrBlockNetworkBorderGroup",
      vpcEncryptionControl: "VpcEncryptionControl",
      tagSpecifications: "TagSpecifications",
      dryRun: "DryRun",
      instanceTenancy: "InstanceTenancy",
      amazonProvidedIpv6CidrBlock: "AmazonProvidedIpv6CidrBlock",
    },
  },
  { additionalProperties: s.json() },
);
