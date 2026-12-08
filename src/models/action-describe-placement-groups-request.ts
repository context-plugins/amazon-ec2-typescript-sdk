import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribePlacementGroupsRequest = {
  /** @default "DescribePlacementGroups" */
  action?: "DescribePlacementGroups";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the placement groups. */
  groupIds?: string[];
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The names of the placement groups. Constraints: You can specify a name only if the placement
   * group is owned by your account. If a placement group is shared with your account, specifying
   * the name results in an error. You must use the GroupId parameter instead.
   */
  groupNames?: string[];
  /**
   * The filters. group-name - The name of the placement group. group-arn - The Amazon Resource Name
   * (ARN) of the placement group. spread-level - The spread level for the placement group (host |
   * rack). state - The state of the placement group (pending | available | deleting | deleted).
   * strategy - The strategy of the placement group (cluster | spread | partition | precision-time).
   * tag: - The key/value combination of a tag assigned to the resource. Use the tag key in the
   * filter name and the tag value as the filter value. For example, to find all resources that have
   * a tag with the key Owner and the va
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribePlacementGroupsRequestSchema: Schema<ActionDescribePlacementGroupsRequest> =
  s.object<ActionDescribePlacementGroupsRequest>(
    {
      action: s.defaulted(s.literal("DescribePlacementGroups"), "DescribePlacementGroups"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      groupIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      groupNames: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        groupIds: "GroupIds",
        dryRun: "DryRun",
        groupNames: "GroupNames",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
