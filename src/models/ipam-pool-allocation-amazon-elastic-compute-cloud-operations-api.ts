import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeIpamPoolAllocationSchema,
  type ResourceTypeIpamPoolAllocation,
} from "./resource-type-ipam-pool-allocation.js";
import { tagSchema, type Tag } from "./tag.js";

export type IpamPoolAllocationAmazonElasticComputeCloudOperationsApi = {
  /**
   * The CIDR for the allocation. A CIDR is a representation of an IP address and its associated
   * network mask (or netmask) and refers to a range of IP addresses. An IPv4 CIDR example is
   * 10.24.34.0/23. An IPv6 CIDR example is 2001:DB8::/32.
   */
  cidr?: string;
  /** The ID of an allocation. */
  ipamPoolAllocationId?: string;
  /** A description of the pool allocation. */
  description?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The type of the resource. */
  resourceType?: ResourceTypeIpamPoolAllocation;
  /** The Amazon Web Services Region of the resource. */
  resourceRegion?: string;
  /** The owner of the resource. */
  resourceOwner?: string;
  /** The tags for the IPAM pool allocation. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPoolAllocationAmazonElasticComputeCloudOperationsApiSchema: Schema<IpamPoolAllocationAmazonElasticComputeCloudOperationsApi> =
  s.object<IpamPoolAllocationAmazonElasticComputeCloudOperationsApi>(
    {
      cidr: s.optional(s.string()),
      ipamPoolAllocationId: s.optional(s.string()),
      description: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeIpamPoolAllocationSchema)),
      resourceRegion: s.optional(s.string()),
      resourceOwner: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        cidr: "Cidr",
        ipamPoolAllocationId: "IpamPoolAllocationId",
        description: "Description",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        resourceRegion: "ResourceRegion",
        resourceOwner: "ResourceOwner",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
