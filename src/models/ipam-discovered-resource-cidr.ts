import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipSourceSchema, type IpSource } from "./ip-source.js";
import { ipamResourceTagSchema, type IpamResourceTag } from "./ipam-resource-tag.js";
import {
  networkInterfaceAttachmentStatusSchema,
  type NetworkInterfaceAttachmentStatus,
} from "./network-interface-attachment-status.js";
import { resourceTypeEipSchema, type ResourceTypeEip } from "./resource-type-eip.js";

export type IpamDiscoveredResourceCidr = {
  /** The resource discovery ID. */
  ipamResourceDiscoveryId?: string;
  /** The resource Region. */
  resourceRegion?: string;
  /** The resource ID. */
  resourceId?: string;
  /** The resource owner ID. */
  resourceOwnerId?: string;
  /** The resource CIDR. */
  resourceCidr?: string;
  /**
   * The source that allocated the IP address space. byoip or amazon indicates public IP address
   * space allocated by Amazon or space that you have allocated with Bring your own IP (BYOIP). none
   * indicates private space.
   */
  ipSource?: IpSource;
  /** The resource type. */
  resourceType?: ResourceTypeEip;
  /** The resource tags. */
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
  /** The VPC ID. */
  vpcId?: string;
  /** The subnet ID. */
  subnetId?: string;
  /**
   * For elastic network interfaces, this is the status of whether or not the elastic network
   * interface is attached.
   */
  networkInterfaceAttachmentStatus?: NetworkInterfaceAttachmentStatus;
  /** The last successful resource discovery time. */
  sampleTime?: Date;
  /** The Availability Zone ID. */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamDiscoveredResourceCidrSchema: Schema<IpamDiscoveredResourceCidr> =
  s.object<IpamDiscoveredResourceCidr>(
    {
      ipamResourceDiscoveryId: s.optional(s.string()),
      resourceRegion: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceOwnerId: s.optional(s.string()),
      resourceCidr: s.optional(s.string()),
      ipSource: s.optional(s.lazy(() => ipSourceSchema)),
      resourceType: s.optional(s.lazy(() => resourceTypeEipSchema)),
      resourceTags: s.optional(s.array(s.lazy(() => ipamResourceTagSchema))),
      ipUsage: s.optional(s.float64()),
      vpcId: s.optional(s.string()),
      subnetId: s.optional(s.string()),
      networkInterfaceAttachmentStatus: s.optional(s.lazy(() => networkInterfaceAttachmentStatusSchema)),
      sampleTime: s.optional(s.dateTime()),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
        resourceRegion: "ResourceRegion",
        resourceId: "ResourceId",
        resourceOwnerId: "ResourceOwnerId",
        resourceCidr: "ResourceCidr",
        ipSource: "IpSource",
        resourceType: "ResourceType",
        resourceTags: "ResourceTags",
        ipUsage: "IpUsage",
        vpcId: "VpcId",
        subnetId: "SubnetId",
        networkInterfaceAttachmentStatus: "NetworkInterfaceAttachmentStatus",
        sampleTime: "SampleTime",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
