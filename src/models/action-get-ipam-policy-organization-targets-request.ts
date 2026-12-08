import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionGetIpamPolicyOrganizationTargetsRequest = {
  /** @default "GetIpamPolicyOrganizationTargets" */
  action?: "GetIpamPolicyOrganizationTargets";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** The ID of the IPAM policy for which to get Amazon Web Services Organizations targets. */
  ipamPolicyId: string;
  /** One or more filters for the Amazon Web Services Organizations targets. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetIpamPolicyOrganizationTargetsRequestSchema: Schema<ActionGetIpamPolicyOrganizationTargetsRequest> =
  s.object<ActionGetIpamPolicyOrganizationTargetsRequest>(
    {
      action: s.defaulted(s.literal("GetIpamPolicyOrganizationTargets"), "GetIpamPolicyOrganizationTargets"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      ipamPolicyId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        ipamPolicyId: "IpamPolicyId",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
