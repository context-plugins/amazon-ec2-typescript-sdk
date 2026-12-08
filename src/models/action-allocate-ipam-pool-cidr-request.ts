import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionAllocateIpamPoolCidrRequest = {
  /** @default "AllocateIpamPoolCidr" */
  action?: "AllocateIpamPoolCidr";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM pool from which you would like to allocate a CIDR. */
  ipamPoolId: string;
  /**
   * The CIDR you would like to allocate from the IPAM pool. Note the following: If there is no
   * DefaultNetmaskLength allocation rule set on the pool, you must specify either the NetmaskLength
   * or the CIDR. If the DefaultNetmaskLength allocation rule is set on the pool, you can specify
   * either the NetmaskLength or the CIDR and the DefaultNetmaskLength allocation rule will be
   * ignored. Possible values: Any available IPv4 or IPv6 CIDR.
   */
  cidr?: string;
  /**
   * The netmask length of the CIDR you would like to allocate from the IPAM pool. Note the
   * following: If there is no DefaultNetmaskLength allocation rule set on the pool, you must
   * specify either the NetmaskLength or the CIDR. If the DefaultNetmaskLength allocation rule is
   * set on the pool, you can specify either the NetmaskLength or the CIDR and the
   * DefaultNetmaskLength allocation rule will be ignored. Possible netmask lengths for IPv4
   * addresses are 0 - 32. Possible netmask lengths for IPv6 addresses are 0 - 128.
   */
  netmaskLength?: number;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** A description for the allocation. */
  description?: string;
  /** A preview of the next available CIDR in a pool. */
  previewNextCidr?: boolean;
  /**
   * Include a particular CIDR range that can be returned by the pool. Allowed CIDRs are only
   * allowed if using netmask length for allocation.
   */
  allowedCidrs?: string[];
  /**
   * Exclude a particular CIDR range from being returned by the pool. Disallowed CIDRs are only
   * allowed if using netmask length for allocation.
   */
  disallowedCidrs?: string[];
  /**
   * The key/value combination of a tag assigned to the resource. Use the tag key in the filter name
   * and the tag value as the filter value. For example, to find all resources that have a tag with
   * the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA for the
   * filter value. If you specify tags, the request is authorized against the allocation resource in
   * addition to the pool resource.
   */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAllocateIpamPoolCidrRequestSchema: Schema<ActionAllocateIpamPoolCidrRequest> =
  s.object<ActionAllocateIpamPoolCidrRequest>(
    {
      action: s.defaulted(s.literal("AllocateIpamPoolCidr"), "AllocateIpamPoolCidr"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPoolId: s.string(),
      cidr: s.optional(s.string()),
      netmaskLength: s.optional(s.int()),
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      previewNextCidr: s.optional(s.boolean()),
      allowedCidrs: s.optional(s.array(s.string())),
      disallowedCidrs: s.optional(s.array(s.string())),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPoolId: "IpamPoolId",
        cidr: "Cidr",
        netmaskLength: "NetmaskLength",
        clientToken: "ClientToken",
        description: "Description",
        previewNextCidr: "PreviewNextCidr",
        allowedCidrs: "AllowedCidrs",
        disallowedCidrs: "DisallowedCidrs",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
