import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { requestIpamResourceTagSchema, type RequestIpamResourceTag } from "./request-ipam-resource-tag.js";
import { resourceTypeEipSchema, type ResourceTypeEip } from "./resource-type-eip.js";

export type ActionGetIpamResourceCidrsRequest = {
  /** @default "GetIpamResourceCidrs" */
  action?: "GetIpamResourceCidrs";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters for the request. For more information about filtering, see Filtering CLI
   * output.
   */
  filters?: Filter[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** The ID of the scope that the resource is in. */
  ipamScopeId: string;
  /** The ID of the IPAM pool that the resource is in. */
  ipamPoolId?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The resource type. */
  resourceType?: ResourceTypeEip;
  resourceTag?: RequestIpamResourceTag;
  /** The ID of the Amazon Web Services account that owns the resource. */
  resourceOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetIpamResourceCidrsRequestSchema: Schema<ActionGetIpamResourceCidrsRequest> =
  s.object<ActionGetIpamResourceCidrsRequest>(
    {
      action: s.defaulted(s.literal("GetIpamResourceCidrs"), "GetIpamResourceCidrs"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      ipamScopeId: s.string(),
      ipamPoolId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeEipSchema)),
      resourceTag: s.optional(s.lazy(() => requestIpamResourceTagSchema)),
      resourceOwner: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        ipamScopeId: "IpamScopeId",
        ipamPoolId: "IpamPoolId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        resourceTag: "ResourceTag",
        resourceOwner: "ResourceOwner",
      },
    },
    { additionalProperties: s.json() },
  );
