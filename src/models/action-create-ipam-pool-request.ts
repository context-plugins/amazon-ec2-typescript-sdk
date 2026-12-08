import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressFamilySchema, type AddressFamily } from "./address-family.js";
import { awsServiceSchema, type AwsService } from "./aws-service.js";
import {
  ipamPoolSourceResourceRequestSchema,
  type IpamPoolSourceResourceRequest,
} from "./ipam-pool-source-resource-request.js";
import { publicIpSourceSchema, type PublicIpSource } from "./public-ip-source.js";
import { requestIpamResourceTagSchema, type RequestIpamResourceTag } from "./request-ipam-resource-tag.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateIpamPoolRequest = {
  /** @default "CreateIpamPool" */
  action?: "CreateIpamPool";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the scope in which you would like to create the IPAM pool. */
  ipamScopeId: string;
  /**
   * The locale for the pool should be one of the following: An Amazon Web Services Region where you
   * want this IPAM pool to be available for allocations. The network border group for an Amazon Web
   * Services Local Zone where you want this IPAM pool to be available for allocations (supported
   * Local Zones). This option is only available for IPAM IPv4 pools in the public scope. Possible
   * values: Any Amazon Web Services Region or supported Amazon Web Services Local Zone. Default is
   * none and means any locale.
   */
  locale?: string;
  /**
   * The ID of the source IPAM pool. Use this option to create a pool within an existing pool. Note
   * that the CIDR you provision for the pool within the source pool must be available in the source
   * pool's CIDR range.
   */
  sourceIpamPoolId?: string;
  /** A description for the IPAM pool. */
  description?: string;
  /**
   * The IP protocol assigned to this IPAM pool. You must choose either IPv4 or IPv6 protocol for a
   * pool.
   */
  addressFamily: AddressFamily;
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
   * Determines if the pool is publicly advertisable. The request can only contain
   * PubliclyAdvertisable if AddressFamily is ipv6 and PublicIpSource is byoip.
   */
  publiclyAdvertisable?: boolean;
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
  allocationResourceTags?: RequestIpamResourceTag[];
  /**
   * The key/value combination of a tag assigned to the resource. Use the tag key in the filter name
   * and the tag value as the filter value. For example, to find all resources that have a tag with
   * the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA for the
   * filter value.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Limits which service in Amazon Web Services that the pool can be used in. "ec2", for example,
   * allows users to use space for Elastic IP addresses and VPCs.
   */
  awsService?: AwsService;
  /**
   * The IP address source for pools in the public scope. Only used for provisioning IP address
   * CIDRs to pools in the public scope. Default is byoip. For more information, see Create IPv6
   * pools in the Amazon VPC IPAM User Guide. By default, you can add only one Amazon-provided IPv6
   * CIDR block to a top-level IPv6 pool if PublicIpSource is amazon. For information on increasing
   * the default limit, see Quotas for your IPAM in the Amazon VPC IPAM User Guide.
   */
  publicIpSource?: PublicIpSource;
  sourceResource?: IpamPoolSourceResourceRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateIpamPoolRequestSchema: Schema<ActionCreateIpamPoolRequest> =
  s.object<ActionCreateIpamPoolRequest>(
    {
      action: s.defaulted(s.literal("CreateIpamPool"), "CreateIpamPool"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamScopeId: s.string(),
      locale: s.optional(s.string()),
      sourceIpamPoolId: s.optional(s.string()),
      description: s.optional(s.string()),
      addressFamily: addressFamilySchema,
      autoImport: s.optional(s.boolean()),
      publiclyAdvertisable: s.optional(s.boolean()),
      allocationMinNetmaskLength: s.optional(s.int()),
      allocationMaxNetmaskLength: s.optional(s.int()),
      allocationDefaultNetmaskLength: s.optional(s.int()),
      allocationResourceTags: s.optional(s.array(s.lazy(() => requestIpamResourceTagSchema))),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      awsService: s.optional(s.lazy(() => awsServiceSchema)),
      publicIpSource: s.optional(s.lazy(() => publicIpSourceSchema)),
      sourceResource: s.optional(s.lazy(() => ipamPoolSourceResourceRequestSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamScopeId: "IpamScopeId",
        locale: "Locale",
        sourceIpamPoolId: "SourceIpamPoolId",
        description: "Description",
        addressFamily: "AddressFamily",
        autoImport: "AutoImport",
        publiclyAdvertisable: "PubliclyAdvertisable",
        allocationMinNetmaskLength: "AllocationMinNetmaskLength",
        allocationMaxNetmaskLength: "AllocationMaxNetmaskLength",
        allocationDefaultNetmaskLength: "AllocationDefaultNetmaskLength",
        allocationResourceTags: "AllocationResourceTags",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        awsService: "AwsService",
        publicIpSource: "PublicIpSource",
        sourceResource: "SourceResource",
      },
    },
    { additionalProperties: s.json() },
  );
