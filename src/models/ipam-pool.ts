import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressFamilyIpamPoolSchema, type AddressFamilyIpamPool } from "./address-family-ipam-pool.js";
import { awsServiceSchema, type AwsService } from "./aws-service.js";
import { ipamPoolSourceResourceSchema, type IpamPoolSourceResource } from "./ipam-pool-source-resource.js";
import { ipamResourceTagSchema, type IpamResourceTag } from "./ipam-resource-tag.js";
import { ipamScopeTypeSchema, type IpamScopeType } from "./ipam-scope-type.js";
import { publicIpSourceIpamPoolSchema, type PublicIpSourceIpamPool } from "./public-ip-source-ipam-pool.js";
import {
  stateAmazonElasticComputeCloudIpamPoolApiSchema,
  type StateAmazonElasticComputeCloudIpamPoolApi,
} from "./state-amazon-elastic-compute-cloud-ipam-pool-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamPool = {
  /** The Amazon Web Services account ID of the owner of the IPAM pool. */
  ownerId?: string;
  /** The ID of the IPAM pool. */
  ipamPoolId?: string;
  /**
   * The ID of the source IPAM pool. You can use this option to create an IPAM pool within an
   * existing source pool.
   */
  sourceIpamPoolId?: string;
  /** The Amazon Resource Name (ARN) of the IPAM pool. */
  ipamPoolArn?: string;
  /** The ARN of the scope of the IPAM pool. */
  ipamScopeArn?: string;
  /**
   * In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default
   * scopes. Each scope represents the IP space for a single network. The private scope is intended
   * for all private IP address space. The public scope is intended for all public IP address space.
   * Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP
   * address overlap or conflict.
   */
  ipamScopeType?: IpamScopeType;
  /** The ARN of the IPAM. */
  ipamArn?: string;
  /** The Amazon Web Services Region of the IPAM pool. */
  ipamRegion?: string;
  /**
   * The locale of the IPAM pool. The locale for the pool should be one of the following: An Amazon
   * Web Services Region where you want this IPAM pool to be available for allocations. The network
   * border group for an Amazon Web Services Local Zone where you want this IPAM pool to be
   * available for allocations (supported Local Zones). This option is only available for IPAM IPv4
   * pools in the public scope. If you choose an Amazon Web Services Region for locale that has not
   * been configured as an operating Region for the IPAM, you'll get an error.
   */
  locale?: string;
  /**
   * The depth of pools in your IPAM pool. The pool depth quota is 10. For more information, see
   * Quotas in IPAM in the Amazon VPC IPAM User Guide.
   */
  poolDepth?: number;
  /** The state of the IPAM pool. */
  state?: StateAmazonElasticComputeCloudIpamPoolApi;
  /** The state message. */
  stateMessage?: string;
  /** The description of the IPAM pool. */
  description?: string;
  /**
   * If selected, IPAM will continuously look for resources within the CIDR range of this pool and
   * automatically import them as allocations into your IPAM. The CIDRs that will be allocated for
   * these resources must not already be allocated to other resources in order for the import to
   * succeed. IPAM will import a CIDR regardless of its compliance with the pool's allocation rules,
   * so a resource might be imported and subsequently marked as noncompliant. If IPAM discovers
   * multiple CIDRs that overlap, IPAM will import the largest CIDR only. If IPAM discovers multiple
   * CIDRs with matching CIDRs, IPAM will
   */
  autoImport?: boolean;
  /**
   * Determines if a pool is publicly advertisable. This option is not available for pools with
   * AddressFamily set to ipv4.
   */
  publiclyAdvertisable?: boolean;
  /** The address family of the pool. */
  addressFamily?: AddressFamilyIpamPool;
  /**
   * The minimum netmask length required for CIDR allocations in this IPAM pool to be compliant. The
   * minimum netmask length must be less than the maximum netmask length. Possible netmask lengths
   * for IPv4 addresses are 0 - 32. Possible netmask lengths for IPv6 addresses are 0 - 128.
   */
  allocationMinNetmaskLength?: number;
  /**
   * The maximum netmask length possible for CIDR allocations in this IPAM pool to be compliant. The
   * maximum netmask length must be greater than the minimum netmask length. Possible netmask
   * lengths for IPv4 addresses are 0 - 32. Possible netmask lengths for IPv6 addresses are 0 - 128.
   */
  allocationMaxNetmaskLength?: number;
  /**
   * The default netmask length for allocations added to this pool. If, for example, the CIDR
   * assigned to this pool is 10.0.0.0/8 and you enter 16 here, new allocations will default to
   * 10.0.0.0/16.
   */
  allocationDefaultNetmaskLength?: number;
  /**
   * Tags that are required for resources that use CIDRs from this IPAM pool. Resources that do not
   * have these tags will not be allowed to allocate space from the pool. If the resources have
   * their tags changed after they have allocated space or if the allocation tagging requirements
   * are changed on the pool, the resource may be marked as noncompliant.
   */
  allocationResourceTags?: IpamResourceTag[];
  /**
   * The key/value combination of a tag assigned to the resource. Use the tag key in the filter name
   * and the tag value as the filter value. For example, to find all resources that have a tag with
   * the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA for the
   * filter value.
   */
  tags?: Tag[];
  /**
   * Limits which service in Amazon Web Services that the pool can be used in. "ec2", for example,
   * allows users to use space for Elastic IP addresses and VPCs.
   */
  awsService?: AwsService;
  /**
   * The IP address source for pools in the public scope. Only used for provisioning IP address
   * CIDRs to pools in the public scope. Default is BYOIP. For more information, see Create IPv6
   * pools in the Amazon VPC IPAM User Guide. By default, you can add only one Amazon-provided IPv6
   * CIDR block to a top-level IPv6 pool. For information on increasing the default limit, see
   * Quotas for your IPAM in the Amazon VPC IPAM User Guide.
   */
  publicIpSource?: PublicIpSourceIpamPool;
  sourceResource?: IpamPoolSourceResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPoolSchema: Schema<IpamPool> = s.object<IpamPool>(
  {
    ownerId: s.optional(s.string()),
    ipamPoolId: s.optional(s.string()),
    sourceIpamPoolId: s.optional(s.string()),
    ipamPoolArn: s.optional(s.string()),
    ipamScopeArn: s.optional(s.string()),
    ipamScopeType: s.optional(s.lazy(() => ipamScopeTypeSchema)),
    ipamArn: s.optional(s.string()),
    ipamRegion: s.optional(s.string()),
    locale: s.optional(s.string()),
    poolDepth: s.optional(s.int()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudIpamPoolApiSchema)),
    stateMessage: s.optional(s.string()),
    description: s.optional(s.string()),
    autoImport: s.optional(s.boolean()),
    publiclyAdvertisable: s.optional(s.boolean()),
    addressFamily: s.optional(s.lazy(() => addressFamilyIpamPoolSchema)),
    allocationMinNetmaskLength: s.optional(s.int()),
    allocationMaxNetmaskLength: s.optional(s.int()),
    allocationDefaultNetmaskLength: s.optional(s.int()),
    allocationResourceTags: s.optional(s.array(s.lazy(() => ipamResourceTagSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    awsService: s.optional(s.lazy(() => awsServiceSchema)),
    publicIpSource: s.optional(s.lazy(() => publicIpSourceIpamPoolSchema)),
    sourceResource: s.optional(s.lazy(() => ipamPoolSourceResourceSchema)),
    _keysMap: {
      ownerId: "OwnerId",
      ipamPoolId: "IpamPoolId",
      sourceIpamPoolId: "SourceIpamPoolId",
      ipamPoolArn: "IpamPoolArn",
      ipamScopeArn: "IpamScopeArn",
      ipamScopeType: "IpamScopeType",
      ipamArn: "IpamArn",
      ipamRegion: "IpamRegion",
      locale: "Locale",
      poolDepth: "PoolDepth",
      state: "State",
      stateMessage: "StateMessage",
      description: "Description",
      autoImport: "AutoImport",
      publiclyAdvertisable: "PubliclyAdvertisable",
      addressFamily: "AddressFamily",
      allocationMinNetmaskLength: "AllocationMinNetmaskLength",
      allocationMaxNetmaskLength: "AllocationMaxNetmaskLength",
      allocationDefaultNetmaskLength: "AllocationDefaultNetmaskLength",
      allocationResourceTags: "AllocationResourceTags",
      tags: "Tags",
      awsService: "AwsService",
      publicIpSource: "PublicIpSource",
      sourceResource: "SourceResource",
    },
  },
  { additionalProperties: s.json() },
);
