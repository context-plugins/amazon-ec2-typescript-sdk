import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceStatusSchema, type ComplianceStatus } from "./compliance-status.js";
import { ipamResourceTagSchema, type IpamResourceTag } from "./ipam-resource-tag.js";
import { managementStateSchema, type ManagementState } from "./management-state.js";
import { overlapStatusSchema, type OverlapStatus } from "./overlap-status.js";
import {
  resourceTypeIpamResourceCidrSchema,
  type ResourceTypeIpamResourceCidr,
} from "./resource-type-ipam-resource-cidr.js";

export type IpamResourceCidr = {
  /** The IPAM ID for an IPAM resource. */
  ipamId?: string;
  /** The scope ID for an IPAM resource. */
  ipamScopeId?: string;
  /** The pool ID for an IPAM resource. */
  ipamPoolId?: string;
  /** The Amazon Web Services Region for an IPAM resource. */
  resourceRegion?: string;
  /** The Amazon Web Services account number of the owner of an IPAM resource. */
  resourceOwnerId?: string;
  /** The ID of an IPAM resource. */
  resourceId?: string;
  /** The name of an IPAM resource. */
  resourceName?: string;
  /** The CIDR for an IPAM resource. */
  resourceCidr?: string;
  /** The type of IPAM resource. */
  resourceType?: ResourceTypeIpamResourceCidr;
  /** The tags for an IPAM resource. */
  resourceTags?: IpamResourceTag[];
  /**
   * The percentage of IP address space in use. To convert the decimal to a percentage, multiply the
   * decimal by 100. Note the following: For resources that are VPCs, this is the percentage of IP
   * address space in the VPC that's taken up by subnet CIDRs. For resources that are subnets, if
   * the subnet has an IPv4 CIDR provisioned to it, this is the percentage of IPv4 address space in
   * the subnet that's in use. If the subnet has an IPv6 CIDR provisioned to it, the percentage of
   * IPv6 address space in use is not represented. The percentage of IPv6 address space in use
   * cannot currently be calculated. For re
   */
  ipUsage?: number;
  /**
   * The compliance status of the IPAM resource. For more information on compliance statuses, see
   * Monitor CIDR usage by resource in the Amazon VPC IPAM User Guide.
   */
  complianceStatus?: ComplianceStatus;
  /**
   * The management state of the resource. For more information about management states, see Monitor
   * CIDR usage by resource in the Amazon VPC IPAM User Guide.
   */
  managementState?: ManagementState;
  /**
   * The overlap status of an IPAM resource. The overlap status tells you if the CIDR for a resource
   * overlaps with another CIDR in the scope. For more information on overlap statuses, see Monitor
   * CIDR usage by resource in the Amazon VPC IPAM User Guide.
   */
  overlapStatus?: OverlapStatus;
  /** The ID of a VPC. */
  vpcId?: string;
  /** The Availability Zone ID. */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamResourceCidrSchema: Schema<IpamResourceCidr> = s.object<IpamResourceCidr>(
  {
    ipamId: s.optional(s.string()),
    ipamScopeId: s.optional(s.string()),
    ipamPoolId: s.optional(s.string()),
    resourceRegion: s.optional(s.string()),
    resourceOwnerId: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceName: s.optional(s.string()),
    resourceCidr: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeIpamResourceCidrSchema)),
    resourceTags: s.optional(s.array(s.lazy(() => ipamResourceTagSchema))),
    ipUsage: s.optional(s.float64()),
    complianceStatus: s.optional(s.lazy(() => complianceStatusSchema)),
    managementState: s.optional(s.lazy(() => managementStateSchema)),
    overlapStatus: s.optional(s.lazy(() => overlapStatusSchema)),
    vpcId: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    _keysMap: {
      ipamId: "IpamId",
      ipamScopeId: "IpamScopeId",
      ipamPoolId: "IpamPoolId",
      resourceRegion: "ResourceRegion",
      resourceOwnerId: "ResourceOwnerId",
      resourceId: "ResourceId",
      resourceName: "ResourceName",
      resourceCidr: "ResourceCidr",
      resourceType: "ResourceType",
      resourceTags: "ResourceTags",
      ipUsage: "IpUsage",
      complianceStatus: "ComplianceStatus",
      managementState: "ManagementState",
      overlapStatus: "OverlapStatus",
      vpcId: "VpcId",
      availabilityZoneId: "AvailabilityZoneId",
    },
  },
  { additionalProperties: s.json() },
);
